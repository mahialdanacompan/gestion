  import { HttpClientModule } from '@angular/common/http';
  import { Component, OnInit } from '@angular/core';
  import { CommonModule, DatePipe, formatDate } from '@angular/common';
  import { FormsModule } from '@angular/forms';
  import { ActivatedRoute, Router } from '@angular/router';
  import { PedidoService } from '../pedido.service';
  import { Pedido } from '../pedido';
  import { Entidad } from '../../tablas/entidad/entidad';
  import { Cargo } from '../../tablas/cargos/cargo';
  import { Marca } from '../../tablas/marcas/marca';
  import { Estado } from '../../tablas/estados/estado';
  import { Tecnico } from '../../tablas/tecnicos/tecnico';
  import { DatosSelectService } from '../datos-select.service';
  import Swal from 'sweetalert2';

  @Component({
    selector: 'app-editar-ped',
    standalone: true,
    imports: [CommonModule, HttpClientModule, FormsModule],
    templateUrl: './editar-ped.component.html',
    styleUrl: './editar-ped.component.css',
    providers: [
      DatePipe
    ]
  })
  export class EditarPedComponent implements OnInit {
    pedido!: Pedido ;
    entidades: Entidad[] = [];
    cargos: Cargo[] = [];
    marcas: Marca[] = [];
    estados: Estado[] = [];
    tecnicos: Tecnico[] = [];

    
    constructor(private route: ActivatedRoute, private pedidoService: PedidoService, 
      private datosSelectService: DatosSelectService,private datePipe: DatePipe) {
    }

    ngOnInit(): void {
      this.entidades = this.datosSelectService.entidades;
      this.cargos = this.datosSelectService.cargos;
      this.marcas = this.datosSelectService.marcas;
      this.estados = this.datosSelectService.estados;
      this.tecnicos = this.datosSelectService.tecnicos;


      this.route.paramMap.subscribe(params => {
        const idPedidoString = params.get('idPedido');
        if (idPedidoString !== null) {
          const idPedido = +idPedidoString;
          this.pedidoService.buscarPedidoPorId(idPedido).subscribe(pedido => {
            this.pedido = pedido;
          });
        } else {
          // Manejo de caso en el que 'idPedido' es null
          console.error('El parámetro idPedido no está presente en la URL');
        }
      });
    }

    guardarPedidoActualizado() {
      this.pedidoService.actualizarPedido(this.pedido).subscribe(
        () => {
          Swal.fire('Éxito', 'Pedido actualizado exitosamente', 'success');
          // Redirige a una página diferente o realiza alguna acción adicional si es necesario
        },
        error => {
          console.error('Error al actualizar el pedido', error);
          Swal.fire('Error', 'Hubo un problema al actualizar el pedido', 'error');
        }
      );
    }


  }
