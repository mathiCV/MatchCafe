import {inject, Injectable} from '@angular/core';
import {HttpClient} from '@angular/common/http';
import {environment} from '../../environments/environment';
import {Cafeteria} from '../model/cafeteria';

@Injectable({
  providedIn: 'root',
})
export class CafeteriaService {
  private url = environment.apiUrl;
  private httpClient = inject(HttpClient);
  constructor(){}
  insert (cafeteria: Cafeteria){
    console.log("Enviando insert: ", cafeteria);
    return this.httpClient.post(this.url + "/cafeteria", cafeteria);
  }
  update(cafeteria: Cafeteria){
    console.log("Enviando update: ", cafeteria);
    return this.httpClient.put(this.url + "/cafeteria", cafeteria);
  }
  delete(id : number){
    return this.httpClient.delete(this.url + "/cafeteria/" + id);
  }  listar() {
    return this.httpClient.get<Cafeteria[]>(`${this.url}/cafeterias`);
  }

  listarPorId(id: number) {
    return this.httpClient.get<Cafeteria>(`${this.url}/cafeteria/${id}`);
  }
  listarPorPropietario(propietarioId: number) {
    return this.httpClient.get<Cafeteria[]>(`${this.url}/cafeterias/propio/${propietarioId}`);
  }
}
