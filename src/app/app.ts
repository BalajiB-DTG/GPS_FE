import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { NavComponent } from './components/nav/nav';
import { DeviceListComponent } from './components/device-list/device-list';
import { MapViewComponent } from './components/map-view/map-view';
import { ApiService } from './api.service';
import { SignalRService } from './signalr.service';
import { MapDevice, LocationUpdate } from './models';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, NavComponent, DeviceListComponent, MapViewComponent],
  template: `
    <app-nav></app-nav>
    <div class="container-fluid py-3">
        <div class="row g-3">
            <div class="col-lg-3 col-md-4">
                <app-device-list 
                    [devices]="deviceList" 
                    [selectedId]="selectedDevice?.id || null"
                    (deviceSelected)="handleDeviceSelection($event)">
                </app-device-list>
            </div>
            <div class="col-lg-9 col-md-8">
                <app-map-view 
                    [devices]="deviceList" 
                    [selectedDevice]="selectedDevice">
                </app-map-view>
            </div>
        </div>
    </div>
  `,
  styles: []
})
export class AppComponent implements OnInit {
  deviceList: MapDevice[] = [];
  selectedDevice: MapDevice | null = null;

  constructor(
    private apiService: ApiService,
    private signalRService: SignalRService
  ) { }

  ngOnInit() {
    this.loadInitialDevices();
    this.signalRService.startConnection();
    this.signalRService.locationUpdates.subscribe(update => {
      this.processUpdate(update);
    });
  }

  loadInitialDevices() {
    this.apiService.getDevices().subscribe(devices => {
      this.deviceList = devices.map(d => ({
        ...d,
        lat: 0,
        lon: 0,
        speed: 0,
        battery: 0
      }));
    });
  }

  processUpdate(update: LocationUpdate) {
    const deviceIndex = this.deviceList.findIndex(d => d.id === update.device_id);
    const updatedDevice: MapDevice = {
      id: update.device_id,
      name: update.name,
      isActive: true, // If we receive an update, it's active
      lastSeen: update.last_seen,
      lat: update.lat,
      lon: update.lon,
      speed: update.speed,
      battery: update.battery
    };

    if (deviceIndex > -1) {
      this.deviceList[deviceIndex] = updatedDevice;
    } else {
      this.deviceList.unshift(updatedDevice);
    }

    // Force change detection by creating a new array reference
    this.deviceList = [...this.deviceList];
  }

  handleDeviceSelection(device: MapDevice) {
    this.selectedDevice = device;
  }
}
