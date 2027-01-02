import {inject, Injectable} from '@angular/core';
import {environment} from '../../environments/environment';
import {HttpClient} from '@angular/common/http';
import {map, Observable} from 'rxjs';
import {RequestDto} from '../model/request-dto';

@Injectable({
  providedIn: 'root',
})
export class LoginService {
  private url = environment.apiUrl;
  private http: HttpClient = inject(HttpClient);
  constructor() { }

  login(requestDto: RequestDto): Observable<any> {
    return this.http.post<any>(this.url + '/authenticate', requestDto, {
      observe: 'response'
    }).pipe(
      map((response) => {
        const body = response.body;
        const headerToken = response.headers.get('Authorization')?.replace('Bearer ', '');
        const token = body?.jwt || headerToken;

        if (token) {
          localStorage.setItem('token', token);
        }

        return body;
      })
    );
  }
  getToken(){
    return localStorage.getItem('token');
  }
}
