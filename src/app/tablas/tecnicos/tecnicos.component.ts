import { Component, OnInit } from '@angular/core';
import { Tecnico } from './tecnico';
import { HttpClientModule } from '@angular/common/http';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { TecnicoService } from './tecnico.service';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-tecnicos',
  standalone: true,
  imports: [CommonModule, HttpClientModule, FormsModule],
  templateUrl: './tecnicos.component.html',
  styleUrl: './tecnicos.component.css'
})
export class TecnicosComponent implements OnInit {
  tecnicos: Tecnico[] = [];
  nombreTec: string = '';
  habilitado: boolean = true; // Estado del técnico
  habilitar: boolean = false;
  tecnicoId: number | null = null; // Para almacenar el ID del técnico
  isEdit: boolean = false;
  constructor(private tecnicoService: TecnicoService) { }
  ngOnInit(): void {
    this.listarTecnicos();
  }

  listarTecnicos(): void {
    this.tecnicoService.listarTecnico().subscribe(
      tecnicos => {
        this.tecnicos = tecnicos;
      },
      error => {
        Swal.fire('Error', 'Error al listar tecnicos', 'error');
      });
  }
  cargarTecnico(): void {
    this.tecnicoService.crearTecnico(this.nombreTec, this.habilitado).subscribe(
      () => {
        this.nombreTec = "";
        this.habilitado = true;
        this.habilitar = false;
        Swal.fire('Éxito', 'Tecnico creado exitosamente', 'success');
        this.listarTecnicos();
      },
      error => {
        if (error.error && error.error.message) {
          Swal.fire('Error', error.error.message, 'error');
        } else {
          Swal.fire('Error', 'Error al crear tecnico', 'error');
        }
      });
  }
  updateTecnico(tecnicoId: number): void {
    const tecnico = {
      id_tecnico: tecnicoId,
      nombreTec: this.nombreTec,
      habilitado: this.habilitado
    };
  
    this.tecnicoService.updateTecnico(tecnico).subscribe(
      () => {
        Swal.fire('Éxito', 'Técnico actualizado exitosamente', 'success');
        this.listarTecnicos(); // Llama a listar los técnicos para refrescar la lista
        this.nombreTec = ""; // Limpia el campo
        this.habilitado = true; // Restablece el estado por defecto
        this.habilitar = false; // Oculta el formulario
      },
      error => {
        if (error.error && error.error.message) {
          Swal.fire('Error', error.error.message, 'error');
        } else {
          Swal.fire('Error', 'Error al actualizar técnico', 'error');
        }
      }
    );
  }
  editarTec(tecnico: Tecnico): void {
    this.tecnicoId = tecnico.id_tecnico; // Establece el ID del técnico
    this.nombreTec = tecnico.nombreTec; // Establece el nombre
    this.habilitado = tecnico.habilitado; // Establece el estado de habilitación
    this.isEdit = true; // Cambia a modo edición
    this.habilitar = true; // Muestra el formulario
}

  eliminarTec(id: number): void {
    Swal.fire({
      title: '¿Está seguro?',
      text: '¿Está seguro de que desea eliminar este tecnico?',
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#3085d6',
      cancelButtonColor: '#d33',
      confirmButtonText: 'Sí, eliminarlo'
    }).then((result) => {
      if (result.isConfirmed) {
      this.tecnicoService.eliminarTecnico(id).subscribe(
        () => {
          this.tecnicos = this.tecnicos.filter(tecnicos => tecnicos.id_tecnico !== id);
          Swal.fire('Éxito', 'Tecnico eliminado exitosamente', 'success');
        },
        error => {
          Swal.fire('Error', 'Error al eliminar tecnico', 'error');
        }
      );
    }
  });
}

cancelar(): void {
  this.resetForm();
  this.habilitar = false; // Oculta el formulario
}

// Método para reiniciar el formulario
private resetForm(): void {
  this.nombreTec = "";
  this.habilitado = true;
  this.tecnicoId = null; // Reinicia el ID
  this.isEdit = false; // Regresa al modo creación
}

}
