import { VehicleClass } from './types';

export interface PendingDriverRegistration {
  phone: string;
  name: string;
  vehicleClass: VehicleClass;
  vehicleNumber: string;
  vehiclePhoto?: string;
}

let pendingReg: PendingDriverRegistration | null = null;

export function setPendingDriverRegistration(data: PendingDriverRegistration | null): void {
  pendingReg = data;
}

export function getPendingDriverRegistration(): PendingDriverRegistration | null {
  return pendingReg;
}
