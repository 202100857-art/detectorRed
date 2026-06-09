import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class OfflineService {

  private STORAGE_KEY = 'datos_pendientes';

  guardarLocalmente(data: any) {

    const datos =
      JSON.parse(
        localStorage.getItem(this.STORAGE_KEY) || '[]'
      );

    datos.push(data);

    localStorage.setItem(
      this.STORAGE_KEY,
      JSON.stringify(datos)
    );
  }

  obtenerPendientes() {

    return JSON.parse(
      localStorage.getItem(this.STORAGE_KEY) || '[]'
    );
  }

  limpiarPendientes() {

    localStorage.removeItem(this.STORAGE_KEY);
  }

  cantidadPendientes(): number {

    return this.obtenerPendientes().length;
  }
}