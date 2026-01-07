import { Injectable } from '@angular/core';
import * as signalR from '@microsoft/signalr';
import { Subject } from 'rxjs';
import { LocationUpdate } from './models';

@Injectable({
    providedIn: 'root'
})
export class SignalRService {
    private hubConnection: signalR.HubConnection;
    public locationUpdates = new Subject<LocationUpdate>();

    constructor() {
        this.hubConnection = new signalR.HubConnectionBuilder()
            .withUrl('/locationHub')
            .withAutomaticReconnect()
            .build();
    }

    public startConnection(): void {
        this.hubConnection
            .start()
            .then(() => console.log('SignalR Connection started'))
            .catch(err => {
                console.error('Error while starting SignalR connection: ' + err);
                setTimeout(() => this.startConnection(), 5000);
            });

        this.hubConnection.on('location_update', (data: LocationUpdate) => {
            this.locationUpdates.next(data);
        });
    }
}
