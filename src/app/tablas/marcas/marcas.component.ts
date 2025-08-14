import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HttpClientModule } from '@angular/common/http';
import { MarcaService } from './marca.service';
import { Marca } from './marca';
import { FormsModule } from '@angular/forms';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-marcas',
  standalone: true,
  imports: [CommonModule, HttpClientModule, FormsModule],
  templateUrl: './marcas.component.html',
  styleUrl: './marcas.component.css'
}) export class MarcasComponent implements OnInit {
  marcas: Marca[] = [];
  nombreMarca: string = '';
  habilitar: boolean = false;

  constructor(private marcaService: MarcaService) { }

  ngOnInit(): void {
    this.listarMarcas();
  }

  listarMarcas() {
    this.marcaService.listarMarcas().subscribe(
      marcas => {
        this.marcas = marcas;
      },
      error => {
        Swal.fire('Error', 'Error al listar marcas', 'error');
      },);
  }

  cargarMarca() {
    this.marcaService.crearMarca(this.nombreMarca).subscribe(
      () => {
        this.nombreMarca = '';
        this.habilitar = false;
        Swal.fire('Éxito', 'Marca creada exitosamente', 'success');
        this.listarMarcas();
      },
      error => {
        if (error.error && error.error.message) {
          Swal.fire('Error', error.error.message, 'error');
        } else {
          Swal.fire('Error', 'Error al crear marca', 'error');
        }
      });
  }

  eliminarMarca(id: number) {
    Swal.fire({
      title: '¿Está seguro?',
      text: '¿Está seguro de que desea eliminar esta marca?',
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#3085d6',
      cancelButtonColor: '#d33',
      confirmButtonText: 'Sí, eliminarlo'
    }).then((result) => {
      if (result.isConfirmed) {
      this.marcaService.eliminarMarca(id).subscribe(
        () => {
          this.marcas = this.marcas.filter(marca => marca.id_marca !== id);
          Swal.fire('Éxito', 'Marca eliminada exitosamente', 'success');
          },
          error => {
            Swal.fire('Error', 'Error al eliminar marca', 'error');
          });
      }
    });
  }
}