import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MapDevice } from '../../models';

@Component({
  selector: 'app-device-list',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="glass-panel p-3 sidebar h-100">
        <h5 class="mb-4 text-white fw-bold d-flex align-items-center" style="font-size: 1.1rem;">
            <i class="fas fa-list-ul me-2 text-secondary"></i> Active Devices
        </h5>
        
        <div id="device-list" class="vstack">
            <div *ngIf="devices.length === 0" class="text-center text-secondary mt-5">
                <i class="fas fa-satellite fa-3x mb-3 opacity-25"></i>
                <p>Waiting for devices...</p>
            </div>
            
            <div *ngFor="let device of devices" 
                 class="device-card p-3 rounded"
                 [class.selected]="device.id === selectedId"
                 (click)="selectDevice(device)">
                
                <div class="d-flex justify-content-between align-items-center mb-2">
                    <span class="fw-bold text-white" style="font-size: 0.95rem;">{{device.name}}</span>
                    <span class="status-dot" [class.status-online]="device.isActive" [class.status-offline]="!device.isActive"></span>
                </div>
                
                <div class="d-flex align-items-center text-secondary mb-2" style="font-size: 0.85rem;">
                    <i class="far fa-clock me-2"></i>
                    <span>{{device.lastSeen | date:'h:mm a'}}</span>
                </div>
                
                <div class="d-flex justify-content-between align-items-center text-secondary" style="font-size: 0.85rem;">
                    <span>
                        <i class="fas fa-tachometer-alt me-2"></i>
                        <span class="text-white-50">{{device.speed || 0}} km/h</span>
                    </span>
                    <span>
                        <i class="fas fa-battery-half me-2"></i>
                        <span class="text-white-50">{{device.battery || '--'}}%</span>
                    </span>
                </div>
            </div>
        </div>
    </div>
  `,
  styles: [`
    .device-card {
        background: rgba(255, 255, 255, 0.03);
        border: 1px solid rgba(255, 255, 255, 0.05);
    }
  `]
})
export class DeviceListComponent {
  @Input() devices: MapDevice[] = [];
  @Input() selectedId: string | null = null;
  @Output() deviceSelected = new EventEmitter<MapDevice>();

  selectDevice(device: MapDevice) {
    this.deviceSelected.emit(device);
  }
}
