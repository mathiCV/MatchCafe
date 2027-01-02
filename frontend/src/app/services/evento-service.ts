import { inject, Injectable } from '@angular/core';
import { environment } from '../../environments/environment';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Evento } from '../model/evento';

@Injectable({
  providedIn: 'root',
})
export class EventoService {
  private url = environment.apiUrl;
  private httpClient = inject(HttpClient);

  insert(evento: Evento): Observable<Evento> {
    return this.httpClient.post<Evento>(`${this.url}/evento`, evento);
  }

  update(evento: Evento): Observable<Evento> {
    return this.httpClient.put<Evento>(`${this.url}/evento`, evento);
  }

  delete(id: number): Observable<void> {
    return this.httpClient.delete<void>(`${this.url}/evento/${id}`);
  }

  listar(){
    return this.httpClient.get<Evento[]>(`${this.url}/eventos`);
  }

  listarPorId(id: number): Observable<Evento> {
    return this.httpClient.get<Evento>(`${this.url}/evento/${id}`);
  }

  filtrarFechaEstado(cafeteriaId: number, estado: string, fecha: string){
    return this.httpClient.get<Evento[]>(`${this.url}/eventos/${cafeteriaId}/${estado}/${fecha}`);
  }

  filtrarRango(cafeteriaId: number, inicio: string, fin: string){
    return this.httpClient.get<Evento[]>(`${this.url}/eventos/rango/${cafeteriaId}/${inicio}/${fin}`);
  }

  filtrarCafeteria(cafeteriaId: number){
    return this.httpClient.get<Evento[]>(`${this.url}/eventos/cafeteria/${cafeteriaId}`);
  }
}
