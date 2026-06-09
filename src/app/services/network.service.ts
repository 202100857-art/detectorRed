import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { Network } from '@capacitor/network';

@Injectable({
  providedIn: 'root'
})
export class NetworkService {

  private networkStatus = new BehaviorSubject<boolean>(true);

  networkStatus$ = this.networkStatus.asObservable();

  constructor() {
    this.initNetworkListener();
  }

  async initNetworkListener() {

    const status = await Network.getStatus();

    this.networkStatus.next(status.connected);

    Network.addListener('networkStatusChange', (status) => {

      console.log('Estado de red:', status.connected);

      this.networkStatus.next(status.connected);

    });
  }

  isOnline(): boolean {
    return this.networkStatus.value;
  }
}