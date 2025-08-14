import { Component } from '@angular/core';
import { EstadoService } from './estado.service';
import { Estado } from './estado';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { HttpClientModule } from '@angular/common/http';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-estados',
  standalone: true,
  imports: [CommonModule, HttpClientModule, FormsModule],
  templateUrl: './estados.component.html',
  styleUrl: './estados.component.css'
})
export class EstadosComponent {
  estados: Estado[] = [];
  nombreEsta = '';
  habilitar: boolean = false;

  constructor(private estadoService: EstadoService) { }

  ngOnInit(): void {
    this.listarEstados();
  }

  listarEstados() {
    this.estadoService.listarEstados().subscribe(
      estados => {
        this.estados = estados;
      },
      error => {
        Swal.fire('Error', 'Error al listar Estados', 'error');
      });
  }

  cargarEstado() {
    this.estadoService.crearEstado(this.nombreEsta).subscribe(
      () => {
        this.nombreEsta = '';
        this.habilitar = false;
        Swal.fire('Éxito', 'Estado creado exitosamente', 'success');
        this.listarEstados();
      },
      error => {
        if (error.error && error.error.message) {
          Swal.fire('Error', error.error.message, 'error');
        } else {
          Swal.fire('Error', 'Error al crear estado', 'error');
        }
      });
  }

  eliminarEstado(id: number) {
    Swal.fire({
      title: '¿Está seguro?',
      text: '¿Está seguro de que desea eliminar este estado?',
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#3085d6',
      cancelButtonColor: '#d33',
      confirmButtonText: 'Sí, eliminarlo'
    }).then((result) => {
      if (result.isConfirmed) {
      this.estadoService.eliminarEstado(id).subscribe(
        () => {
          this.estados = this.estados.filter(estado => estado.id_estado !== id);
          Swal.fire('Éxito', 'Estado eliminado exitosamente', 'success');
          },
          error => {
            Swal.fire('Error', 'Error al eliminar estado', 'error');
          }
        );
      }
    });
  }
}
