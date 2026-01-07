import { Component } from '@angular/core';

@Component({
  selector: 'app-nav',
  standalone: true,
  template: `
    <nav class="navbar navbar-expand-lg navbar-dark navbar-custom sticky-top">
        <div class="container-fluid">
            <a class="navbar-brand fw-bold d-flex align-items-center" href="#">
                <i class="fas fa-satellite-dish text-primary me-2"></i>
                <span style="letter-spacing: 0.5px;">Antigravity GPS</span>
            </a>
            <div class="d-flex align-items-center gap-3">
                <span class="badge rounded-pill bg-success bg-opacity-25 text-success border border-success border-opacity-25 d-flex align-items-center px-3 py-2">
                    <i class="fas fa-wifi me-2" style="font-size: 0.8rem;"></i> Live
                </span>
                <button class="btn btn-outline-light btn-sm rounded-pill px-3 py-2 d-flex align-items-center">
                    <i class="fas fa-mobile-alt me-2"></i> Connect Device
                </button>
            </div>
        </div>
    </nav>
  `,
  styles: [`
    .navbar-brand { font-size: 1.25rem; }
    .badge { font-weight: 500; font-size: 0.85rem; }
  `]
})
export class NavComponent { }
