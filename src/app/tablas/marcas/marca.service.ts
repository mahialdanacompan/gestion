import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Marca } from './marca';

@Injectable({
  providedIn: 'root'
})
export class MarcaService {
  private urlEndpoint: string = 'http://localhost:8080/app/marcas';

  constructor(private http: HttpClient) { }

  listarMarcas(): Observable<Marca[]> {
    return this.http.get<Marca[]>(this.urlEndpoint);
  }

  crearMarca(nombreMarca: string): Observable<any> {
    return this.http.post<any>(this.urlEndpoint + '/crear', { nombreMarca });
  }

  eliminarMarca(id: number): Observable<any> {
    return this.http.delete<any>(this.urlEndpoint + `/eliminar/${id}`)
  }

}