import { CommonModule } from '@angular/common';
import { HttpClientModule } from '@angular/common/http';
import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { PedidoService } from '../pedido.service';
import { Pedido } from '../pedido';
import { Router } from '@angular/router';
import { NgxPaginationModule } from 'ngx-pagination';


@Component({
  selector: 'app-listado-pedidos',
  standalone: true,
  imports: [CommonModule, HttpClientModule, FormsModule, NgxPaginationModule],
  templateUrl: './listado-pedidos.component.html',
  styleUrl: './listado-pedidos.component.css',
  providers: [
  ]
})
export class ListadoPedidosComponent implements OnInit {

  pedidos: Pedido[] = [];
  idPedido!: number;
  claveExterna!: number;
  buscarDomicilio: string = '';
  buscarNumero: string = '';
  buscarNombreApellido: string = '';
  p: number = 1;
  collection: Pedido[] = [];  
  
  constructor(private pedidoService: PedidoService, private router: Router) { }
  ngOnInit(): void {
    this.obtenerPedidos();
  }
  obtenerPedidos() {
    this.pedidoService.listarPedidos().subscribe(
      pedidos => {
        this.pedidos = pedidos;
      },
      error => {
        console.error('Error al obtener Pedidos', error);
      }
    )
  }
  buscarPedidoPorClaveExterna() {
    this.pedidoService.buscarPedidoPorClaveExterna(this.claveExterna).subscribe(
      pedido => {
        this.pedidos = [pedido];
      },
      error => {
        console.error('Error al buscar pedido por clave externa', error);
      }
    );
  }

  buscarPedidoPorId() {
    this.pedidoService.buscarPedidoPorId(this.idPedido).subscribe(
      pedido => {
        this.pedidos = [pedido]; 
      },
      error => {
        console.error('Error al buscar pedido por ID', error);
      }
    );
  }
  verEditarPedido(idPedido: number) {
    this.router.navigate(['/editar-ped', idPedido]);
  }
  filtrarPedidosPorDomicilio() {
    const valorBusqueda = this.buscarDomicilio.toLowerCase();

    if (!valorBusqueda.trim()) {
      this.obtenerPedidos();
      return;
    }
    this.pedidos = this.pedidos.filter(pedido => {
      const cliente = pedido.cliente;
      const domicilioCompleto = `${cliente.domicilio.localidad} ${cliente.domicilio.calle} ${cliente.domicilio.altura} ${cliente.domicilio.piso}`;
      return domicilioCompleto.toLowerCase().includes(valorBusqueda);
    });
  }

  filtrarPedidosPorNumero() {
    const valorBusqueda = this.buscarNumero.toLowerCase();
    if (!valorBusqueda.trim()) {
      this.obtenerPedidos();
      return;
    }
    this.pedidos = this.pedidos.filter(pedido => {
      const cliente = pedido.cliente;
      const telefonoCliente = cliente.telefono.toString().toLowerCase();
      const celularCliente = cliente.celular.toString().toLowerCase();
      return telefonoCliente.includes(valorBusqueda) || celularCliente.includes(valorBusqueda);
    });
  }
  filtrarPedidosPorNombreApellido() {
    const valorBusqueda = this.buscarNombreApellido.toLowerCase();

    if (!valorBusqueda.trim()) {
      this.obtenerPedidos();
      return;
    }

    this.pedidos = this.pedidos.filter(pedido => {
      const cliente = pedido.cliente;
      const nombreCompleto = `${cliente.nombreCli} ${cliente.apellidoCli}`;
      return nombreCompleto.toLowerCase().includes(valorBusqueda);
    });
  }


}