import { Injectable } from '@angular/core';
import { Cargo } from './cargo';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';
import { AuthService } from '../../services/auth.service';

@Injectable({
  providedIn: 'root'
})
export class CargoService {

  private urlEndpoint: string = 'http://localhost:8080/app/cargos';

  constructor(private http: HttpClient) { }


  listarCargos(): Observable<Cargo[]> {
    return this.http.get<Cargo[]>(this.urlEndpoint);
  }

  crearCargo(nombreCargo: string): Observable<any> {
    return this.http.post<any>(this.urlEndpoint + '/crear', { nombreCargo });
  }

  eliminarCargo(id: number): Observable<any> {
    return this.http.delete<any>(this.urlEndpoint + `/eliminar/${id}`); 
  }

}

