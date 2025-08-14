import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { tap } from 'rxjs/operators';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  usuario: any = {}; 
  token!: string;
  private URL: string = 'http://localhost:8080/auth/login';

  constructor(private http: HttpClient) { }

  loginUser({ username, password }: any): Observable<any> {
    return this.http.post<any>(this.URL, { username, password }).pipe(
      tap(response => {
        if (response.status) {
          this.setToken(response.jwt);
          this.setUsername(response.username); // Guarda el usuario en un objeto
        }
      })
    );
  }

  setToken(token: string) {
    this.token = token;
    sessionStorage.setItem('token', token);
  }

  setUsername(username: string) {
    this.usuario = username ;
    sessionStorage.setItem('username', this.usuario); // Almacena como JSON
  }

  getToken(): string | null {
    return this.token || sessionStorage.getItem('token');
  }

  getUsername(): any {
    return this.usuario.username ;
  }

  isLoggedIn(): boolean {
    return this.getToken() !== null;
  }

  isAdmin(): boolean {
    return this.usuario.isAdmin; // Asegúrate de que esto esté definido correctamente
  }

  authenticated(): boolean {
    return this.usuario.isAuth; // Asegúrate de que esto esté definido correctamente
  }

  logout() {
    sessionStorage.removeItem('token');
    sessionStorage.removeItem('username'); // Elimina el nombre de usuario al cerrar sesión
  }
}
