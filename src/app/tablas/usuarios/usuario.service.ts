import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class UsuarioService {
  private urlEndpoint: string = 'http://localhost:8080/app/tecnicos/';

  constructor(private http: HttpClient) { }

}
