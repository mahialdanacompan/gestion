import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable} from 'rxjs';
import { Entidad } from './entidad';

@Injectable({
  providedIn: 'root'
})
export class EntidadService {

  private urlEndpoint: string = 'http://localhost:8080/app/entidad';

  constructor(private http: HttpClient) { }

  listarEntidad(): Observable<Entidad[]> {
    return this.http.get<Entidad[]>(this.urlEndpoint );
  }

  crearEntidad(nombreEnt: string): Observable<any> {
    return this.http.post<any>(this.urlEndpoint + '/crear', { nombreEnt })
  }
  eliminarEntidad(id: number): Observable<any> {
  
    return this.http.delete<any>(this.urlEndpoint + `/eliminar/${id}`)

  }
}
