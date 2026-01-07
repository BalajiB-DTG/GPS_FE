export interface Device {
    id: string;
    name: string;
    isActive: boolean;
    lastSeen: string;
}

export interface LocationUpdate {
    device_id: string;
    name: string;
    lat: number;
    lon: number;
    battery: number;
    speed: number;
    last_seen: string;
}

export interface MapDevice extends Device {
    lat?: number;
    lon?: number;
    speed?: number;
    battery?: number;
}
