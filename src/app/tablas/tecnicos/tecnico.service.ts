import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Tecnico } from './tecnico';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class TecnicoService {
  private urlEndpoint: string = 'http://localhost:8080/app/tecnicos';

  constructor(private http: HttpClient) { }

  listarTecnico(): Observable<Tecnico[]> {
    return this.http.get<Tecnico[]>(this.urlEndpoint);
  }

  crearTecnico(nombreTec: string, habilitado: boolean): Observable<any> {
    return this.http.post<any>(this.urlEndpoint + '/crear', { nombreTec, habilitado });
  }

  updateTecnico(tecnico: { id_tecnico: number; nombreTec: string; habilitado: boolean }): Observable<any> {
    return this.http.put<any>(this.urlEndpoint +`/${tecnico.id_tecnico}`, tecnico);
  }
  eliminarTecnico(id: number): Observable<any> {
    return this.http.delete<any>(this.urlEndpoint + `/eliminar/${id}`)
  }
}
