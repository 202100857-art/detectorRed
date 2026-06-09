import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';

import {
  IonContent,
  IonHeader,
  IonTitle,
  IonToolbar,
  IonCard,
  IonCardHeader,
  IonCardContent
} from '@ionic/angular/standalone';

import { NetworkService } from '../services/network.service';

@Component({
  selector: 'app-home',
  templateUrl: './home.page.html',
  styleUrls: ['./home.page.scss'],
  standalone: true,
  imports: [
    CommonModule,
    IonContent,
    IonHeader,
    IonTitle,
    IonToolbar,
    IonCard,
    IonCardHeader,
    IonCardContent
  ]
})
export class HomePage implements OnInit {

  isOnline = true;

  constructor(private networkService: NetworkService) {}

  ngOnInit() {

    this.networkService.networkStatus$
      .subscribe(status => {

        this.isOnline = status;

      });
  }
}