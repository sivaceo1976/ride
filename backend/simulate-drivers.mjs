import WebSocket from 'ws';

const WS_BASE_URL = process.env.WS_URL || 'ws://127.0.0.1:4000/ws/driver';
const API_BASE_URL = process.env.API_URL || 'http://127.0.0.1:4000';
const OSRM_BASE_URL = process.env.OSRM_URL || 'https://router.project-osrm.org';
const BURST_MODE = process.argv.includes('--surge-burst') || process.env.SURGE_BURST === 'true';

// Corridor Hubs: Marandahalli -> Palacode -> Dharmapuri
const CORRIDOR_HUBS = [
  { name: 'Marandahalli', lat: 12.3712, lng: 78.0067, count: 8 },
  { name: 'Palacode',     lat: 12.2965, lng: 78.0837, count: 6 },
  { name: 'Dharmapuri',   lat: 12.1211, lng: 78.1582, count: 6 },
];

const VEHICLE_CLASSES = ['BIKE', 'SEDAN', 'SEDAN', 'SUV'];

const VIRTUAL_DRIVERS = [];
let driverIndex = 1;

for (const hub of CORRIDOR_HUBS) {
  for (let i = 0; i < hub.count; i++) {
    const paddedNum = String(driverIndex).padStart(2, '0');
    const vClass = VEHICLE_CLASSES[(driverIndex - 1) % VEHICLE_CLASSES.length];
    const angle = (2 * Math.PI * i) / hub.count;
    const radiusOffset = 0.002 + (i % 3) * 0.0015;

    VIRTUAL_DRIVERS.push({
      id: `11111111-1111-4111-8111-1111111111${paddedNum}`,
      name: `Driver ${paddedNum} (${hub.name} · ${vClass})`,
      hub: hub.name,
      class: vClass,
      homeLat: hub.lat,
      homeLng: hub.lng,
      offsetLat: Number((Math.cos(angle) * radiusOffset).toFixed(6)),
      offsetLng: Number((Math.sin(angle) * radiusOffset).toFixed(6)),
    });
    driverIndex++;
  }
}

const osrmRouteCache = new Map();
const osrmInFlightRequests = new Map();

/**
 * Fetches real road waypoints from OSRM between two coordinates with in-memory caching
 * and concurrent request deduplication. Returns cloned { lat, lng } waypoints.
 */
async function fetchOsrmWaypoints(start, end) {
  const cacheKey = `${start.lat.toFixed(3)},${start.lng.toFixed(3)}->${end.lat.toFixed(3)},${end.lng.toFixed(3)}`;

  const cached = osrmRouteCache.get(cacheKey);
  if (cached) {
    return cached.map((pt) => ({ ...pt }));
  }

  let pending = osrmInFlightRequests.get(cacheKey);
  if (!pending) {
    pending = (async () => {
      try {
        const url = `${OSRM_BASE_URL}/route/v1/driving/${start.lng},${start.lat};${end.lng},${end.lat}?overview=full&geometries=geojson`;
        const controller = new AbortController();
        const timeout = setTimeout(() => controller.abort(), 8000);

        const res = await fetch(url, { signal: controller.signal });
        clearTimeout(timeout);

        if (!res.ok) throw new Error(`OSRM HTTP ${res.status}`);
        const data = await res.json();
        const coords = data.routes?.[0]?.geometry?.coordinates;

        if (Array.isArray(coords) && coords.length > 0) {
          // GeoJSON uses [lng, lat] — convert to { lat, lng }
          const waypoints = coords.map(([lng, lat]) => ({ lat, lng }));
          osrmRouteCache.set(cacheKey, waypoints);
          return waypoints;
        }
      } catch (err) {
        console.warn(`[OSRM FALLBACK] Using straight-line route (${err.message})`);
      }
      return null;
    })().finally(() => {
      osrmInFlightRequests.delete(cacheKey);
    });

    osrmInFlightRequests.set(cacheKey, pending);
  }

  const resolved = await pending;
  if (resolved && resolved.length > 0) {
    return resolved.map((pt) => ({ ...pt }));
  }
  return [{ lat: end.lat, lng: end.lng }];
}

/**
 * Advances (lat, lng) along an array of road waypoints by `maxStepDeg` per tick.
 */
function advanceAlongWaypoints(lat, lng, waypoints, maxStepDeg) {
  let remainingStep = maxStepDeg;
  let curLat = lat;
  let curLng = lng;
  let bearing = 0;

  while (waypoints.length > 0 && remainingStep > 0) {
    const nextPt = waypoints[0];
    const dLat = nextPt.lat - curLat;
    const dLng = nextPt.lng - curLng;
    const dist = Math.hypot(dLat, dLng);

    if (dist <= 1e-7) {
      waypoints.shift();
      continue;
    }

    bearing = (Math.atan2(dLng, dLat) * (180 / Math.PI) + 360) % 360;

    if (dist <= remainingStep) {
      curLat = nextPt.lat;
      curLng = nextPt.lng;
      remainingStep -= dist;
      waypoints.shift();
    } else {
      curLat += (dLat / dist) * remainingStep;
      curLng += (dLng / dist) * remainingStep;
      remainingStep = 0;
    }
  }

  return {
    lat: curLat,
    lng: curLng,
    bearing,
    arrived: waypoints.length === 0,
  };
}

async function postRideAction(rideId, action, body) {
  let res = await fetch(`${API_BASE_URL}/api/v1/rides/${rideId}/${action}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  });

  if (res.status === 404) {
    res = await fetch(`${API_BASE_URL}/rides/${rideId}/${action}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
    });
  }

  return res;
}

async function fetchRideDetails(rideId) {
  let res = await fetch(`${API_BASE_URL}/api/v1/rides/${rideId}`);
  if (res.status === 404) {
    res = await fetch(`${API_BASE_URL}/rides/${rideId}`);
  }
  if (!res.ok) return null;
  const data = await res.json();
  return data.ride || data;
}

function startVirtualDriver(driver, startDelayMs) {
  setTimeout(() => {
    let lat = driver.homeLat + driver.offsetLat;
    let lng = driver.homeLng + driver.offsetLng;
    let bearing = Math.floor(Math.random() * 360);

    let phase = 'IDLE';
    let activeRideId = null;
    let pickupLocation = null;
    let dropoffLocation = null;
    let routeWaypoints = [];
    let rideOtp = null;
    let isTransitioning = false;

    const url = `${WS_BASE_URL}?driverId=${driver.id}`;
    const ws = new WebSocket(url);

    ws.on('open', () => {
      console.log(`[ONLINE] ${driver.name} at (${lat.toFixed(4)}, ${lng.toFixed(4)})`);
      ws.send(JSON.stringify({
        type: 'DUTY_STATUS',
        driverId: driver.id,
        status: 'ONLINE',
        vehicleClass: driver.class,
      }));
    });

    ws.on('message', async (raw) => {
      try {
        const msg = JSON.parse(raw.toString());

        if (msg.type === 'ERROR') {
          console.error(`[GATEWAY ERROR] ${driver.name}:`, JSON.stringify(msg));
          return;
        }

        if (msg.type === 'RIDE_OFFER' && !activeRideId) {
          const jitterMs = 800 + Math.floor(Math.random() * 1200);
          console.log(`[OFFER] ${driver.name} received offer ${msg.rideId} — accepting in ${jitterMs}ms...`);

          setTimeout(async () => {
            try {
              const res = await postRideAction(msg.rideId, 'accept', { driverId: driver.id });

              if (!res.ok) {
                console.log(`[LOCK/SKIP] ${driver.name} missed offer (${res.status}): ${await res.text()}`);
                return;
              }

              const acceptData = await res.json().catch(() => ({}));
              const rideObj = acceptData.ride || acceptData;

              activeRideId = msg.rideId;
              pickupLocation = msg.pickupLocation || rideObj.pickupLocation || { lat: driver.homeLat, lng: driver.homeLng };
              dropoffLocation = msg.dropoffLocation || rideObj.dropoffLocation || { lat: 12.1211, lng: 78.1582 };
              rideOtp = rideObj.otp || rideObj.pickupOtp || null;

              if (!rideOtp) {
                const details = await fetchRideDetails(activeRideId);
                rideOtp = details?.otp || details?.pickupOtp || '0000';
              }

              // Fetch real OSRM road path from driver's current position to pickup
              routeWaypoints = await fetchOsrmWaypoints({ lat, lng }, pickupLocation);
              phase = 'EN_ROUTE_PICKUP';

              console.log(`[ACCEPTED] ${driver.name} locked ride ${activeRideId} (OTP: ${rideOtp}) — following ${routeWaypoints.length} road waypoints to pickup...`);
            } catch (err) {
              console.error(`[ERROR] ${driver.name} failed /accept:`, err.message);
            }
          }, jitterMs);
        }
      } catch {
        // Ignore non-JSON frames
      }
    });

    const interval = setInterval(async () => {
      if (ws.readyState !== WebSocket.OPEN) return;

      // 1. Follow road waypoints to Pickup
      if (phase === 'EN_ROUTE_PICKUP' && pickupLocation && !isTransitioning) {
        const step = advanceAlongWaypoints(lat, lng, routeWaypoints, 0.002);
        lat = step.lat;
        lng = step.lng;
        if (step.bearing) bearing = step.bearing;

        if (step.arrived) {
          isTransitioning = true;
          lat = pickupLocation.lat;
          lng = pickupLocation.lng;
          phase = 'AT_PICKUP';

          try {
            const arrivedRes = await postRideAction(activeRideId, 'arrived', { driverId: driver.id });
            console.log(`[ARRIVED] ${driver.name} at pickup (HTTP ${arrivedRes.status}). Verifying OTP ${rideOtp} in 2.5s...`);

            setTimeout(async () => {
              try {
                const startRes = await postRideAction(activeRideId, 'start', {
                  driverId: driver.id,
                  otp: String(rideOtp),
                });

                if (startRes.ok) {
                  // Fetch real OSRM road path from Pickup to Dropoff (e.g., Marandahalli -> Dharmapuri)
                  routeWaypoints = await fetchOsrmWaypoints(pickupLocation, dropoffLocation);
                  phase = 'IN_PROGRESS';
                  console.log(`[STARTED] ${driver.name} verified OTP — following ${routeWaypoints.length} road waypoints to dropoff!`);
                } else {
                  console.error(`[START ERROR] ${driver.name} (${startRes.status}): ${await startRes.text()}`);
                  activeRideId = null;
                  pickupLocation = null;
                  dropoffLocation = null;
                  routeWaypoints = [];
                  rideOtp = null;
                  phase = 'IDLE';
                  if (ws.readyState === WebSocket.OPEN) {
                    ws.send(JSON.stringify({
                      type: 'DUTY_STATUS',
                      driverId: driver.id,
                      status: 'ONLINE',
                      vehicleClass: driver.class,
                    }));
                  }
                }
              } catch (err) {
                console.error(`[START ERROR] ${driver.name}:`, err.message);
                phase = 'IDLE';
                activeRideId = null;
              } finally {
                isTransitioning = false;
              }
            }, 2500);
          } catch (err) {
            console.error(`[ARRIVED ERROR] ${driver.name}:`, err.message);
            phase = 'IDLE';
            activeRideId = null;
            isTransitioning = false;
          }
        }
      }
      // 2. Follow road waypoints along NH/SH corridor to Dropoff
      else if (phase === 'IN_PROGRESS' && dropoffLocation && !isTransitioning) {
        // ~0.007 deg (~780m) per 1.5s tick so the full road curve completes in ~45–55 seconds
        const step = advanceAlongWaypoints(lat, lng, routeWaypoints, 0.007);
        lat = step.lat;
        lng = step.lng;
        if (step.bearing) bearing = step.bearing;

        if (step.arrived) {
          isTransitioning = true;
          lat = dropoffLocation.lat;
          lng = dropoffLocation.lng;

          try {
            const completeRes = await postRideAction(activeRideId, 'complete', {
              driverId: driver.id,
              finalDistanceKm: 32.4,
              finalDurationMin: 42,
            });
            console.log(`[COMPLETED] ${driver.name} finished ride ${activeRideId} (HTTP ${completeRes.status}) — returning to ${driver.hub} hub!`);
          } catch (err) {
            console.error(`[COMPLETE ERROR] ${driver.name}:`, err.message);
          } finally {
            activeRideId = null;
            pickupLocation = null;
            dropoffLocation = null;
            routeWaypoints = [];
            rideOtp = null;
            phase = 'IDLE';
            // Return virtual driver near its home hub for consecutive Marandahalli bookings
            lat = driver.homeLat + driver.offsetLat;
            lng = driver.homeLng + driver.offsetLng;
            isTransitioning = false;

            if (ws.readyState === WebSocket.OPEN) {
              ws.send(JSON.stringify({
                type: 'DUTY_STATUS',
                driverId: driver.id,
                status: 'ONLINE',
                vehicleClass: driver.class,
              }));
            }
          }
        }
      }
      // 3. Idle patrol around hub
      else if (phase === 'IDLE') {
        const distFromHome = Math.hypot(lat - driver.homeLat, lng - driver.homeLng);
        if (distFromHome > 0.011) {
          bearing = (Math.atan2(driver.homeLng - lng, driver.homeLat - lat) * (180 / Math.PI) + 360) % 360;
        } else {
          bearing = (bearing + (Math.random() * 24 - 12) + 360) % 360;
        }
        const rad = (bearing * Math.PI) / 180;
        lat += Math.cos(rad) * 0.00018;
        lng += Math.sin(rad) * 0.00018;
      }

      ws.send(JSON.stringify({
        type: 'TELEMETRY',
        driverId: driver.id,
        vehicleClass: driver.class,
        lat: Number(lat.toFixed(6)),
        lng: Number(lng.toFixed(6)),
        bearing: Math.round(bearing),
        speed: phase === 'IN_PROGRESS' ? 58 : phase === 'EN_ROUTE_PICKUP' ? 36 : 24,
        timestamp: Date.now(),
        ...(activeRideId ? { rideId: activeRideId } : {}),
      }));
    }, 1500);

    ws.on('close', () => {
      clearInterval(interval);
      console.log(`[OFFLINE] ${driver.name} disconnected.`);
    });
  }, startDelayMs);
}

async function getBurstRiderToken() {
  const email = process.env.BURST_RIDER_EMAIL || 'surge-burst-rider@veloce.ai';
  const password = process.env.BURST_RIDER_PASSWORD || 'burst-rider-123';

  const loginRes = await fetch(`${API_BASE_URL}/api/v1/auth/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email, password }),
  });

  if (loginRes.ok) {
    const data = await loginRes.json();
    return data.token;
  }

  const registerRes = await fetch(`${API_BASE_URL}/api/v1/auth/register`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      name: 'Surge Burst Test Rider',
      phone: '+15559990000',
      email,
      password,
      role: 'RIDER',
    }),
  });

  if (!registerRes.ok) {
    const errBody = await registerRes.text().catch(() => '');
    throw new Error(`Failed to authenticate burst rider (${registerRes.status}): ${errBody}`);
  }

  const regData = await registerRes.json();
  return regData.token;
}

async function triggerSurgeBurst() {
  console.log('\n[SURGE BURST] Authenticating test rider...');
  let token;
  try {
    token = await getBurstRiderToken();
  } catch (err) {
    console.error('[SURGE BURST] Auth failed:', err.message);
    return;
  }
  console.log('\n[SURGE BURST] Firing 10 concurrent ride requests in Marandahalli...');
  const endpoints = [`${API_BASE_URL}/api/v1/rides/request`, `${API_BASE_URL}/rides/request`];

  const burstPromises = Array.from({ length: 10 }, async (_, idx) => {
    const i = idx + 1;
    const payload = {
      riderId: `99999999-9999-4999-8999-9999999999${String(i).padStart(2, '0')}`,
      pickupLocation: {
        lat: 12.3712 + (Math.random() * 0.003 - 0.0015),
        lng: 78.0067 + (Math.random() * 0.003 - 0.0015),
      },
      pickupAddress: `Marandahalli Bus Stand #${i}`,
      dropoffLocation: { lat: 12.1211, lng: 78.1582 },
      dropoffAddress: 'Dharmapuri Town Bus Stand',
      vehicleClass: 'SEDAN',
    };

    try {
      let res = await fetch(endpoints[0], {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(payload),
      });
      if (res.status === 404) {
        res = await fetch(endpoints[1], {
          method: 'POST',
          headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
          body: JSON.stringify(payload),
        });
      }
      const data = await res.json().catch(() => ({}));
      const rideId = data.ride?.id || data.id || 'unknown';
      const surge = data.ride?.surgeMultiplier || data.surgeMultiplier || 1.0;
      const driverId = data.ride?.driverId || data.driverId || 'pending';
      console.log(`[BURST #${i}] HTTP ${res.status} — Ride: ${rideId} | Surge: ${surge}x | Driver: ${driverId}`);
    } catch (err) {
      console.error(`[BURST #${i}] Request failed:`, err.message);
    }
  });

  await Promise.all(burstPromises);
}

console.log(`Spawning ${VIRTUAL_DRIVERS.length} road-following virtual drivers across Marandahalli, Palacode, and Dharmapuri...`);
VIRTUAL_DRIVERS.forEach((driver, idx) => startVirtualDriver(driver, idx * 120));

if (BURST_MODE) {
  setTimeout(triggerSurgeBurst, 5000);
}