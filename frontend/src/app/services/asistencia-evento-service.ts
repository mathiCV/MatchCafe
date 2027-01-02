import { inject, Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../environments/environment';
import { AsistenciaEvento } from '../model/asistencia-evento';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class AsistenciaEventoService {
  private url = environment.apiUrl;
  private httpClient = inject(HttpClient);
  insert(asistenciaEvento: AsistenciaEvento): Observable<AsistenciaEvento> {
    return this.httpClient.post<AsistenciaEvento>(`${this.url}/asistenciaevento`, asistenciaEvento);
  }
  update(asistenciaEvento: AsistenciaEvento): Observable<AsistenciaEvento> {
    return this.httpClient.put<AsistenciaEvento>(`${this.url}/asistenciaevento`, asistenciaEvento);
  }
  delete(id: number): Observable<void> {
    return this.httpClient.delete<void>(`${this.url}/asistenciaevento/${id}`);
  }
  listar(): Observable<AsistenciaEvento[]> {
    return this.httpClient.get<AsistenciaEvento[]>(`${this.url}/asistenciaseventos`);
  }
  listarPorId(id: number): Observable<AsistenciaEvento> {
    return this.httpClient.get<AsistenciaEvento>(`${this.url}/asistenciaevento/${id}`);
  }
}
