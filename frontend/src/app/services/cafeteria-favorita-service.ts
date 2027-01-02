import { inject, Injectable } from '@angular/core';
import { environment } from '../../environments/environment';
import { HttpClient } from '@angular/common/http';
import { CafeteriaFavorita } from '../model/cafeteria-favorita';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class CafeteriaFavoritaService {
  private url = environment.apiUrl;
  private httpClient = inject(HttpClient);

  insert(cafeteriaFavorita: CafeteriaFavorita): Observable<CafeteriaFavorita> {
    return this.httpClient.post<CafeteriaFavorita>(`${this.url}/cafeteriafavorita`, cafeteriaFavorita);
  }
  update(cafeteriaFavorita: CafeteriaFavorita): Observable<CafeteriaFavorita> {
    return this.httpClient.put<CafeteriaFavorita>(`${this.url}/cafeteriafavorita`, cafeteriaFavorita);
  }
  delete(id: number): Observable<void> {
    return this.httpClient.delete<void>(`${this.url}/cafeteriafavorita/${id}`);
  }
  listar(): Observable<CafeteriaFavorita[]> {
    return this.httpClient.get<CafeteriaFavorita[]>(`${this.url}/cafeteriasfavoritas`);
  }
  listarPorId(id: number): Observable<CafeteriaFavorita> {
    return this.httpClient.get<CafeteriaFavorita>(`${this.url}/cafeteriafavorita/${id}`);
  }
  listarPorConsumidor(consumidorId: number): Observable<CafeteriaFavorita[]> {
    return this.httpClient.get<CafeteriaFavorita[]>(`${this.url}/cafeteriafavorita/consumidor/${consumidorId}`);
  }
}
