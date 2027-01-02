import { inject, Injectable } from '@angular/core';
import { environment } from '../../environments/environment';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { PropietarioCafeteria } from '../model/propietario-cafeteria';

@Injectable({
  providedIn: 'root',
})
export class PropietarioCafeteriaService {
  private url = environment.apiUrl;
  private httpClient = inject(HttpClient);

  insert(propietariocafeteria: PropietarioCafeteria) {
    return this.httpClient.post<PropietarioCafeteria>(`${this.url}/propietariocafeteria`, propietariocafeteria);
  }
  update(propietariocafeteria: PropietarioCafeteria) {
    return this.httpClient.put<PropietarioCafeteria>(`${this.url}/propietariocafeteria`, propietariocafeteria);
  }
  delete(id: number): Observable<void> {
    return this.httpClient.delete<void>(`${this.url}/propietariocafeteria/${id}`);
  }
  listar(): Observable<PropietarioCafeteria[]> {
    return this.httpClient.get<PropietarioCafeteria[]>(`${this.url}/propietarioscafeterias`);
  }
  listarPorId(id: number) {
    return this.httpClient.get<PropietarioCafeteria>(`${this.url}/propietariocafeteria/${id}`);
  }
  obtenerIdPropio(userId: number): Observable<number> {
    return this.httpClient.get<number>(`${this.url}/propietariocafeteria/propio/${userId}`);
  }
}
