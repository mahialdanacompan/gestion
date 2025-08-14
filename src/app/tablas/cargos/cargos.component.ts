import { Component, OnInit } from '@angular/core';
import { Cargo } from './cargo';
import { CargoService } from './cargo.service';
import { CommonModule } from '@angular/common';
import { HttpClientModule } from '@angular/common/http';
import { FormsModule } from '@angular/forms';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-cargos',
  standalone: true,
  imports: [CommonModule, HttpClientModule, FormsModule],
  templateUrl: './cargos.component.html',
  styleUrl: './cargos.component.css'
})
export class CargosComponent implements OnInit {

  cargos: Cargo[] = [];
  nombreCargo: string = '';
  habilitar: boolean = false;

  constructor(private cargoService: CargoService) { }

  ngOnInit(): void {
    this.listarCargos()
  }
  listarCargos() {
    this.cargoService.listarCargos().subscribe(
      cargos => {
        this.cargos = cargos;
      },
      error => {
        Swal.fire('Error', 'Error al listar cargos', 'error');
      }
    );
  }

  cargarCargos() {
    this.cargoService.crearCargo(this.nombreCargo)
      .subscribe(
        () => {
          this.nombreCargo = '';
          this.habilitar = false;
          Swal.fire('Éxito', 'Cargo creado exitosamente', 'success');
          this.listarCargos();
        },
        error => {
          if (error.error && error.error.message) {
            Swal.fire('Error', error.error.message, 'error');
          } else {
            Swal.fire('Error', 'Error al crear cargo', 'error');
          }
        }
      );
  }

  eliminarCargo(id: number) {
    Swal.fire({
      title: '¿Está seguro?',
      text: '¿Está seguro de que desea eliminar este cargo?',
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#3085d6',
      cancelButtonColor: '#d33',
      confirmButtonText: 'Sí, eliminarlo'
    }).then((result) => {
      if (result.isConfirmed) {
        this.cargoService.eliminarCargo(id).subscribe(
          () => {
            this.cargos = this.cargos.filter(cargo => cargo.id_cargo !== id);
            Swal.fire('Éxito', 'Cargo eliminado exitosamente', 'success');
          },
          error => {
            Swal.fire('Error', 'Error al eliminar cargo', 'error');
          }
        );
      }
    });
  }
}
