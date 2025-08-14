import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import Swal from 'sweetalert2';
import { AuthService } from '../services/auth.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-auth',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './auth.component.html',
  styleUrl: './auth.component.css'
})
export class AuthComponent {

  usuario = {
    username: '',
    password: ''
  };

  constructor(private authService: AuthService, private router: Router) { }
  onSubmit() {
    if (!this.usuario.username || !this.usuario.password) {
      Swal.fire(
        'Error de validación',
        '¡Username y password son requeridos!',
        'error'
      );
    } else {
      this.authService.loginUser(this.usuario).subscribe(
        response => {
          const token = response.jwt; 
          if (token) {
            this.authService.setToken(token);
            Swal.fire(
              'Inicio de sesión exitoso',
              '¡Bienvenido!',
              'success'
            );
            this.router.navigate(['/listadoPedido']);
          } else {
            Swal.fire(
              'Error de autenticación',
              'No se recibió token de autenticación',
              'error'
            );
          }
        },
        error => {
          const errorMessage = error?.error?.message || 'Error desconocido';
          Swal.fire(
            'Error de autenticación',
            errorMessage,
            'error'
          );
          console.error('Error de inicio de sesión', error);
        }
      );
    }
  }
}