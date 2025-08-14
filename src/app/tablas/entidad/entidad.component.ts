import { Component, OnInit } from '@angular/core';
import { Entidad } from './entidad';
import { EntidadService } from './entidad.service';
import { CommonModule } from '@angular/common';
import { HttpClientModule } from '@angular/common/http';
import { FormsModule } from '@angular/forms';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-entidad',
  standalone: true,
  imports: [CommonModule, HttpClientModule, FormsModule],
  templateUrl: './entidad.component.html',
  styleUrl: './entidad.component.css'
})
export class EntidadComponent implements OnInit {

  entidad: Entidad[] = [];
  nombreEnt = '';
  habilitar: boolean = false;

  constructor(private entidadService: EntidadService) { }

  ngOnInit(): void {
    this.listarEntidad();
  }

  listarEntidad() {
    this.entidadService.listarEntidad().subscribe(
      entidad => {
        this.entidad = entidad;
      },
      error => {
        Swal.fire('Error', 'Error al listar entidades', 'error');
      },
    );
  }

  cargarEntidad() {
    this.entidadService.crearEntidad(this.nombreEnt).subscribe(
      () => {
        this.nombreEnt = '';
        this.habilitar = false;
        Swal.fire('Éxito', 'Entidad creada exitosamente', 'success');
        this.listarEntidad();
      },
      error => {
        if (error.error && error.error.message) {
          Swal.fire('Error', error.error.message, 'error');
        } else {
          Swal.fire('Error', 'Error al crear entidad', 'error');
        }
      });
  }
  eliminarEntidad(id: number) {
    Swal.fire({
      title: '¿Está seguro?',
      text: '¿Está seguro de que desea eliminar esta entidad?',
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#3085d6',
      cancelButtonColor: '#d33',
      confirmButtonText: 'Sí, eliminarlo'
    }).then((result) => {
      if (result.isConfirmed) {
        this.entidadService.eliminarEntidad(id).subscribe(
          () => {
            this.entidad = this.entidad.filter(entidad => entidad.id_entidad !== id);
            Swal.fire('Éxito', 'Entidad eliminada exitosamente', 'success');
          },
          error => {
            Swal.fire('Error', 'Error al eliminar entidad', 'error');
          });
      }
    });
  }
}
