import { Component, OnInit, AfterViewInit, Input, OnChanges, SimpleChanges } from '@angular/core';
import * as L from 'leaflet';
import { MapDevice } from '../../models';

@Component({
  selector: 'app-map-view',
  standalone: true,
  template: `
    <div class="glass-panel p-1 h-100">
        <div id="map" class="map-container rounded-3"></div>
    </div>
  `,
  styles: [`
    :host { display: block; height: 100%; }
    .map-container { background: #0a0f1e; height: 100%; min-height: 400px; }
  `]
})
export class MapViewComponent implements OnInit, OnChanges, AfterViewInit {
  @Input() devices: MapDevice[] = [];
  @Input() selectedDevice: MapDevice | null = null;

  private map!: L.Map;
  private markers: { [id: string]: L.Marker } = {};

  ngOnInit() {
    // Wait for view to be ready
  }

  ngAfterViewInit() {
    this.initMap();
    // Force Leaflet to recalculate size after DOM is fully ready
    setTimeout(() => {
      this.map.invalidateSize();
    }, 200);
  }

  ngOnChanges(changes: SimpleChanges) {
    if (changes['devices'] && this.map) {
      this.updateMarkers();
    }
    if (changes['selectedDevice'] && this.selectedDevice && this.map) {
      this.focusOnDevice(this.selectedDevice);
    }
  }

  private initMap() {
    // Initialize map with a dark theme by default
    this.map = L.map('map', {
      zoomControl: true,
      attributionControl: false
    }).setView([12.9716, 77.5946], 13); // Default view

    const darkTheme = L.tileLayer('https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png', {
      maxZoom: 19
    }).addTo(this.map);

    const satelliteTheme = L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}', {
      maxZoom: 19
    });

    const baseMaps = {
      "Dark Mode": darkTheme,
      "Satellite": satelliteTheme
    };

    L.control.layers(baseMaps, {}, { position: 'topright' }).addTo(this.map);

    // Position zoom control as seen in screenshot
    this.map.zoomControl.setPosition('topleft');
  }

  private updateMarkers() {
    if (!this.map) return;

    this.devices.forEach(device => {
      if (device.lat && device.lon) {
        const popupContent = `
          <div style="font-family: 'Inter', sans-serif; min-width: 150px; padding: 2px;">
            <div style="color: #007bff; font-weight: 600; font-size: 1.1rem; margin-bottom: 4px;">${device.name}</div>
            <hr style="margin: 8px 0; border: 0; border-top: 1px solid #eee;">
            <div style="display: flex; flex-direction: column; gap: 6px;">
                <div style="display: flex; align-items: center; font-size: 0.9rem; color: #333;">
                    <i class="fas fa-tachometer-alt" style="color: #007bff; width: 18px; text-align: center;"></i>
                    <span style="margin-left: 8px;"><b>${device.speed || 0}</b> km/h</span>
                </div>
                <div style="display: flex; align-items: center; font-size: 0.9rem; color: #333;">
                    <i class="fas fa-battery-half" style="color: #28a745; width: 18px; text-align: center;"></i>
                    <span style="margin-left: 8px;"><b>${device.battery || '--'}</b>%</span>
                </div>
                <div style="display: flex; align-items: center; font-size: 0.85rem; color: #666;">
                    <i class="far fa-clock" style="width: 18px; text-align: center;"></i>
                    <span style="margin-left: 8px;">${new Date(device.lastSeen).toLocaleTimeString()}</span>
                </div>
            </div>
          </div>
        `;

        if (this.markers[device.id]) {
          const marker = this.markers[device.id];
          marker.setLatLng([device.lat, device.lon]);
          marker.setPopupContent(popupContent);
        } else {
          const icon = L.divIcon({
            className: 'custom-marker',
            html: `<div style="
                background-color: #22c55e; 
                width: 12px; 
                height: 12px; 
                border-radius: 50%; 
                box-shadow: 0 0 10px #22c55e; 
                border: 2px solid #ffffff;
            "></div>`,
            iconSize: [12, 12],
            iconAnchor: [6, 6]
          });

          const marker = L.marker([device.lat, device.lon], { icon }).addTo(this.map);
          marker.bindPopup(popupContent, {
            className: 'custom-popup',
            offset: [0, -5]
          });
          this.markers[device.id] = marker;
        }
      }
    });
  }

  private focusOnDevice(device: MapDevice) {
    if (device.lat && device.lon && this.map) {
      this.map.flyTo([device.lat, device.lon], 16, {
        animate: true,
        duration: 1.5
      });
      if (this.markers[device.id]) {
        this.markers[device.id].openPopup();
      }
    }
  }
}
