import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Estado } from './estado';

@Injectable({
  providedIn: 'root'
})
export class EstadoService {
  private urlEndpoint: string = 'http://localhost:8080/app/estados';

  constructor(private http: HttpClient) { }

  listarEstados(): Observable<Estado[]> {
    return this.http.get<Estado[]>(this.urlEndpoint);
  }

  crearEstado(nombreEsta: string): Observable<any> {
    return this.http.post<any>(this.urlEndpoint + '/crear', { nombreEsta });
  }

  eliminarEstado(id: number): Observable<any> {
   
    return this.http.delete<any>(this.urlEndpoint + `/eliminar/${id}`)
  }

}
