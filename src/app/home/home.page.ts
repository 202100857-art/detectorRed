import { Component, OnInit } from '@angular/core';
import { CommonModule, DatePipe } from '@angular/common';
import { FormsModule } from '@angular/forms';

import {
  IonHeader,
  IonToolbar,
  IonTitle,
  IonContent
} from '@ionic/angular/standalone';

import { NetworkService } from '../services/network.service';
import { OfflineService } from '../services/offline.service';

@Component({
  selector: 'app-home',
  templateUrl: './home.page.html',
  styleUrls: ['./home.page.scss'],
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    DatePipe,
    IonHeader,
    IonToolbar,
    IonTitle,
    IonContent
  ]
})
export class HomePage implements OnInit {

  isOnline = true;

  nombre = '';

  pendientes = 0;

  datosPendientes: any[] = [];

  constructor(
    private networkService: NetworkService,
    private offlineService: OfflineService
  ) {}

  ngOnInit() {

    this.actualizarPendientes();

    this.networkService.networkStatus$
      .subscribe(async (status) => {

        this.isOnline = status;

        if (status) {
          await this.sincronizarDatos();
        }

      });
  }

  guardarDato() {

    if (!this.nombre.trim()) {
      alert('Ingrese un nombre');
      return;
    }

    const dato = {
      nombre: this.nombre,
      fecha: new Date()
    };

    if (this.isOnline) {

      console.log('Enviado al servidor:', dato);

      alert('Dato enviado al servidor');

    } else {

      this.offlineService.guardarLocalmente(dato);

      alert('Guardado localmente en modo offline');

      this.actualizarPendientes();
    }

    this.nombre = '';
  }

  actualizarPendientes() {

    this.pendientes =
      this.offlineService.cantidadPendientes();

    this.datosPendientes =
      this.offlineService.obtenerPendientes();
  }

  async sincronizarDatos() {

    const pendientes =
      this.offlineService.obtenerPendientes();

    if (pendientes.length > 0) {

      console.log(
        'Sincronizando datos:',
        pendientes
      );

      this.offlineService.limpiarPendientes();

      this.actualizarPendientes();

      alert(
        pendientes.length +
        ' registros sincronizados correctamente'
      );
    }
  }
  modoAvionSimulado = false;
  toggleModoAvion() {

  this.modoAvionSimulado =
    !this.modoAvionSimulado;

  this.isOnline =
    !this.modoAvionSimulado;

  if (this.isOnline) {
    this.sincronizarDatos();
  }
}
}