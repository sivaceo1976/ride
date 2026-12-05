import React, { useEffect, useMemo, useRef } from 'react';
import { StyleProp, StyleSheet, View, ViewStyle } from 'react-native';
import WebView, { type WebViewMessageEvent, type WebViewProps } from 'react-native-webview';

export type OsmMarkerType = 'driver' | 'pickup' | 'dropoff' | 'user';

export interface OsmMapMarker {
  id: string;
  latitude: number;
  longitude: number;
  title?: string;
  description?: string;
  color?: string;
  type?: OsmMarkerType;
}

export interface OsmCoordinate {
  latitude: number;
  longitude: number;
}

export interface OsmRegion {
  latitude: number;
  longitude: number;
  zoom?: number;
  latitudeDelta?: number;
  longitudeDelta?: number;
}

export interface OsmMapViewProps {
  center?: OsmRegion;
  region?: OsmRegion;
  initialRegion?: OsmRegion;
  zoom?: number;
  recenterNonce?: number;
  markers?: OsmMapMarker[];
  routeCoordinates?: OsmCoordinate[];
  style?: StyleProp<ViewStyle>;
  onMapPress?: (coordinate: OsmCoordinate) => void;
  onRegionChangeComplete?: (region: { latitude: number; longitude: number; zoom: number }) => void;
}

const DEFAULT_CENTER: OsmRegion = {
  latitude: 12.3712,
  longitude: 78.0067,
  zoom: 14,
};

function resolveZoom(target?: OsmRegion, explicitZoom?: number): number {
  if (typeof target?.zoom === 'number') {
    return Math.min(19, Math.max(2, Math.round(target.zoom)));
  }
  if (typeof explicitZoom === 'number') {
    return Math.min(19, Math.max(2, Math.round(explicitZoom)));
  }
  if (typeof target?.latitudeDelta === 'number' && target.latitudeDelta > 0) {
    const derived = Math.round(Math.log2(360 / target.latitudeDelta));
    return Math.min(19, Math.max(2, derived));
  }
  return 14;
}

function buildLeafletHtml(initialLat: number, initialLng: number, initialZoom: number): string {
  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no" />
  <link rel="stylesheet" href="https://unpkg.com/leaflet@1.9.4/dist/leaflet.css" />
  <style>
    html, body, #map {
      margin: 0;
      padding: 0;
      width: 100%;
      height: 100%;
      background: #07090D;
      overflow: hidden;
    }
    .leaflet-control-attribution {
      font-size: 9px !important;
      background: rgba(13, 16, 23, 0.82) !important;
      color: #94a3b8 !important;
    }
    .leaflet-control-attribution a {
      color: #cbd5e1 !important;
    }
    .osm-pin-wrapper {
      background: transparent;
      border: none;
    }
  </style>
</head>
<body>
  <div id="map"></div>
  <script src="https://unpkg.com/leaflet@1.9.4/dist/leaflet.js"></script>
  <script>
    (function () {
      function postToNative(payload) {
        if (window.ReactNativeWebView && typeof window.ReactNativeWebView.postMessage === 'function') {
          window.ReactNativeWebView.postMessage(JSON.stringify(payload));
        }
      }

      if (typeof L === 'undefined') {
        postToNative({ type: 'MAP_ERROR', message: 'Leaflet failed to load' });
        return;
      }

      var map = L.map('map', {
        zoomControl: false,
        attributionControl: true
      }).setView([${initialLat}, ${initialLng}], ${initialZoom});

      L.tileLayer('https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png', {
        subdomains: 'abcd',
        maxZoom: 19,
        attribution: '&copy; OpenStreetMap contributors &copy; CARTO'
      }).addTo(map);

      var markerLayer = L.layerGroup().addTo(map);
      var routeOutline = null;
      var routeLine = null;
      var lastCenterKey = '';
      var lastRouteKey = '';
      var isProgrammatic = false;
      var programmaticTimer = null;

      function beginProgrammaticMove() {
        isProgrammatic = true;
        if (programmaticTimer) clearTimeout(programmaticTimer);
        programmaticTimer = setTimeout(function () {
          isProgrammatic = false;
        }, 500);
      }

      function escapeHtml(str) {
        return String(str || '')
          .replace(/&/g, '&amp;')
          .replace(/</g, '&lt;')
          .replace(/>/g, '&gt;')
          .replace(/"/g, '&quot;')
          .replace(/'/g, '&#39;');
      }

      function defaultColor(type) {
        switch (type) {
          case 'pickup': return '#3B82F6';
          case 'dropoff': return '#FF6B00';
          case 'driver': return '#FF6B00';
          case 'user': return '#3B82F6';
          default: return '#FF6B00';
        }
      }

      function createPinIcon(marker) {
        var type = marker.type || 'pickup';
        var color = marker.color || defaultColor(type);

        if (type === 'user') {
          return L.divIcon({
            className: 'osm-pin-wrapper',
            iconSize: [28, 28],
            iconAnchor: [14, 14],
            popupAnchor: [0, -14],
            html:
              '<svg width="28" height="28" viewBox="0 0 28 28" xmlns="http://www.w3.org/2000/svg">' +
                '<circle cx="14" cy="14" r="12" fill="' + escapeHtml(color) + '" fill-opacity="0.28" />' +
                '<circle cx="14" cy="14" r="7" fill="' + escapeHtml(color) + '" stroke="#FFFFFF" stroke-width="2.5" />' +
              '</svg>'
          });
        }

        if (type === 'driver') {
          return L.divIcon({
            className: 'osm-pin-wrapper',
            iconSize: [34, 34],
            iconAnchor: [17, 17],
            popupAnchor: [0, -18],
            html:
              '<svg width="34" height="34" viewBox="0 0 34 34" xmlns="http://www.w3.org/2000/svg">' +
                '<circle cx="17" cy="17" r="14" fill="' + escapeHtml(color) + '" stroke="#FFFFFF" stroke-width="2.5" />' +
                '<path d="M11 19l1.6-4.5c.3-.9 1.1-1.5 2-1.5h4.8c.9 0 1.7.6 2 1.5L23 19v3.2c0 .4-.3.8-.8.8h-1c-.4 0-.8-.3-.8-.8V21h-6.8v1.2c0 .4-.3.8-.8.8h-1c-.4 0-.8-.3-.8-.8V19zm2.4-2.5h7.2l-.8-2.1h-5.6l-.8 2.1z" fill="#FFFFFF"/>' +
              '</svg>'
          });
        }

        var innerShape = type === 'dropoff'
          ? '<rect x="10.5" y="9.5" width="7" height="7" rx="1.2" fill="#FFFFFF" />'
          : '<circle cx="14" cy="13" r="4" fill="#FFFFFF" />';

        return L.divIcon({
          className: 'osm-pin-wrapper',
          iconSize: [28, 38],
          iconAnchor: [14, 36],
          popupAnchor: [0, -34],
          html:
            '<svg width="28" height="38" viewBox="0 0 28 38" xmlns="http://www.w3.org/2000/svg">' +
              '<path d="M14 1C7.4 1 2 6.4 2 13c0 8.9 10.6 22.4 11.1 23 .5.6 1.4.6 1.9 0C15.4 35.4 26 21.9 26 13 26 6.4 20.6 1 14 1z" fill="' + escapeHtml(color) + '" stroke="#FFFFFF" stroke-width="2" />' +
              innerShape +
            '</svg>'
        });
      }

      map.on('click', function (e) {
        postToNative({
          type: 'MAP_PRESS',
          latitude: e.latlng.lat,
          longitude: e.latlng.lng
        });
      });

      map.on('moveend', function () {
        if (isProgrammatic) {
          isProgrammatic = false;
          if (programmaticTimer) {
            clearTimeout(programmaticTimer);
            programmaticTimer = null;
          }
          return;
        }
        var c = map.getCenter();
        postToNative({
          type: 'REGION_CHANGE_COMPLETE',
          latitude: c.lat,
          longitude: c.lng,
          zoom: map.getZoom()
        });
      });

      window.__updateOsmMap = function (payload) {
        if (!payload) return;

        markerLayer.clearLayers();
        var markers = Array.isArray(payload.markers) ? payload.markers : [];
        for (var i = 0; i < markers.length; i++) {
          var m = markers[i];
          if (typeof m.latitude !== 'number' || typeof m.longitude !== 'number') continue;
          var lm = L.marker([m.latitude, m.longitude], { icon: createPinIcon(m) });
          if (m.title || m.description) {
            var popupHtml =
              (m.title ? '<strong>' + escapeHtml(m.title) + '</strong>' : '') +
              (m.description ? '<div style="font-size:11px;margin-top:2px;">' + escapeHtml(m.description) + '</div>' : '');
            lm.bindPopup(popupHtml);
          }
          lm.addTo(markerLayer);
        }

        var route = Array.isArray(payload.routeCoordinates) ? payload.routeCoordinates : [];
        var latLngs = [];
        for (var j = 0; j < route.length; j++) {
          var pt = route[j];
          if (typeof pt.latitude === 'number' && typeof pt.longitude === 'number') {
            latLngs.push([pt.latitude, pt.longitude]);
          }
        }
        var routeKey = latLngs.length >= 2
          ? latLngs.length + ':' + latLngs[0][0].toFixed(5) + ',' + latLngs[0][1].toFixed(5) + ':' + latLngs[latLngs.length - 1][0].toFixed(5) + ',' + latLngs[latLngs.length - 1][1].toFixed(5)
          : '';

        if (routeOutline) {
          map.removeLayer(routeOutline);
          routeOutline = null;
        }
        if (routeLine) {
          map.removeLayer(routeLine);
          routeLine = null;
        }

        var fittedRoute = false;
        if (latLngs.length >= 2) {
          routeOutline = L.polyline(latLngs, {
            color: '#FF6B00',
            weight: 10,
            opacity: 0.28,
            lineCap: 'round',
            lineJoin: 'round'
          }).addTo(map);
          routeLine = L.polyline(latLngs, {
            color: '#FF6B00',
            weight: 4.5,
            opacity: 0.98,
            lineCap: 'round',
            lineJoin: 'round'
          }).addTo(map);

          if (routeKey !== lastRouteKey) {
            lastRouteKey = routeKey;
            beginProgrammaticMove();
            map.fitBounds(routeLine.getBounds(), { padding: [40, 40], maxZoom: 16, animate: false });
            fittedRoute = true;
          }
        } else {
          lastRouteKey = '';
        }

        if (!fittedRoute && payload.center && typeof payload.center.latitude === 'number' && typeof payload.center.longitude === 'number') {
          var targetLat = payload.center.latitude;
          var targetLng = payload.center.longitude;
          var targetZoom = typeof payload.center.zoom === 'number' ? payload.center.zoom : map.getZoom();
          var recenterNonce = payload.recenterNonce || 0;
          var centerKey = targetLat.toFixed(5) + ',' + targetLng.toFixed(5) + ',' + targetZoom + ',' + recenterNonce;

          if (centerKey !== lastCenterKey) {
            lastCenterKey = centerKey;
            var currentCenter = map.getCenter();
            var movedMeters = currentCenter.distanceTo(L.latLng(targetLat, targetLng));
            if (movedMeters > 1 || map.getZoom() !== targetZoom) {
              beginProgrammaticMove();
              map.setView([targetLat, targetLng], targetZoom, { animate: true });
            }
          }
        }
      };

      postToNative({ type: 'MAP_READY' });
    })();
  </script>
</body>
</html>`;
}

export default function OsmMapView({
  center,
  region,
  initialRegion,
  zoom,
  recenterNonce = 0,
  markers = [],
  routeCoordinates = [],
  style,
  onMapPress,
  onRegionChangeComplete,
}: OsmMapViewProps) {
  const webViewRef = useRef<WebView<WebViewProps>>(null);
  const mapReadyRef = useRef(false);

  const activeRegion = center ?? region ?? initialRegion ?? DEFAULT_CENTER;
  const resolvedZoom = resolveZoom(center ?? region ?? initialRegion, zoom);

  const initialRef = useRef({
    latitude: activeRegion.latitude,
    longitude: activeRegion.longitude,
    zoom: resolvedZoom,
  });

  const html = useMemo(
    () =>
      buildLeafletHtml(
        initialRef.current.latitude,
        initialRef.current.longitude,
        initialRef.current.zoom
      ),
    []
  );

  const latestPayload = useMemo(
    () => ({
      center:
        center || region
          ? {
              latitude: (center ?? region)!.latitude,
              longitude: (center ?? region)!.longitude,
              zoom: resolveZoom(center ?? region, zoom),
            }
          : undefined,
      recenterNonce,
      markers,
      routeCoordinates,
    }),
    [center, region, zoom, recenterNonce, markers, routeCoordinates]
  );

  const latestPayloadRef = useRef(latestPayload);
  latestPayloadRef.current = latestPayload;

  const syncToWebView = () => {
    if (!mapReadyRef.current || !webViewRef.current) return;
    const serialized = JSON.stringify(latestPayloadRef.current);
    webViewRef.current.injectJavaScript(
      `window.__updateOsmMap && window.__updateOsmMap(${serialized}); true;`
    );
  };

  useEffect(() => {
    syncToWebView();
  }, [latestPayload]);

  const handleMessage = (event: WebViewMessageEvent) => {
    try {
      const msg = JSON.parse(event.nativeEvent.data) as
        | { type: 'MAP_READY' }
        | { type: 'MAP_PRESS'; latitude: number; longitude: number }
        | { type: 'REGION_CHANGE_COMPLETE'; latitude: number; longitude: number; zoom: number }
        | { type: 'MAP_ERROR'; message?: string };

      if (msg.type === 'MAP_READY') {
        mapReadyRef.current = true;
        syncToWebView();
      } else if (msg.type === 'MAP_PRESS') {
        onMapPress?.({ latitude: msg.latitude, longitude: msg.longitude });
      } else if (msg.type === 'REGION_CHANGE_COMPLETE') {
        onRegionChangeComplete?.({
          latitude: msg.latitude,
          longitude: msg.longitude,
          zoom: msg.zoom,
        });
      }
    } catch {
      // Ignore malformed messages from WebView
    }
  };

  return (
    <View style={[styles.container, style]}>
      <WebView<WebViewProps>
        ref={webViewRef}
        source={{ html }}
        originWhitelist={['*']}
        javaScriptEnabled={true}
        domStorageEnabled={true}
        onMessage={handleMessage}
        scrollEnabled={false}
        bounces={false}
        overScrollMode="never"
        style={styles.webview}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#07090D',
    overflow: 'hidden',
  },
  webview: {
    flex: 1,
    backgroundColor: '#07090D',
  },
});
