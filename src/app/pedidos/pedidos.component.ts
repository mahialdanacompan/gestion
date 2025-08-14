import { Component, OnInit } from '@angular/core';
import { Entidad } from '../tablas/entidad/entidad';
import { EntidadService } from '../tablas/entidad/entidad.service';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { CargoService } from '../tablas/cargos/cargo.service';
import { Cargo } from '../tablas/cargos/cargo';
import { MarcaService } from '../tablas/marcas/marca.service';
import { Marca } from '../tablas/marcas/marca';
import { Pedido } from './pedido';
import { PedidoService } from './pedido.service';
import Swal from 'sweetalert2';
import { Estado } from '../tablas/estados/estado';
import { EstadoService } from '../tablas/estados/estado.service';
import { Tecnico } from '../tablas/tecnicos/tecnico';
import { TecnicoService } from '../tablas/tecnicos/tecnico.service';
import { DatosSelectService } from './datos-select.service';


@Component({
  selector: 'app-pedidos',
  standalone: true,
  imports: [CommonModule, FormsModule,],
  templateUrl: './pedidos.component.html',
  styleUrl: './pedidos.component.css',
  providers: []
})
export class PedidosComponent implements OnInit {
  habilitar: boolean = false;
  entidades: Entidad[] = [];
  cargos: Cargo[] = [];
  marcas: Marca[] = [];
  estados: Estado[] = [];
  tecnicos: Tecnico[] = [];
  pedidos: Pedido[] = [];
  pedido: Pedido = new Pedido(); // Instancia de Pedido



  constructor(private entidadService: EntidadService, private cargoService: CargoService, private marcaService: MarcaService,
    private estadoService: EstadoService, private tecnicoService: TecnicoService, private pedidoService: PedidoService,
    private datosSelectService: DatosSelectService) {

  }

  ngOnInit(): void {
    this.obtenerEntidades();
    this.obtenerCargos();
    this.obtenerMarcas();
    this.obtenerEstados();
    this.obtenerTecnicos();

  }

  obtenerEntidades() {
    this.entidadService.listarEntidad().subscribe(
      entidades => {
        this.entidades = entidades;
        this.datosSelectService.guardarEntidades(entidades);
      },
      error => {
        console.error('Error al obtener las entidades', error);
      }
    );
  }
  obtenerCargos() {
    this.cargoService.listarCargos().subscribe(
      cargos => {
        this.cargos = cargos;
        this.datosSelectService.guardarCargos(cargos);
      }
    )
  }
  obtenerMarcas() {
    this.marcaService.listarMarcas().subscribe(
      marcas => {
        this.marcas = marcas;
        this.datosSelectService.guardarMarcas(marcas);
      },
      error => {
        console.error('Error al obtener las marcas', error);
      }
    )
  }
  obtenerEstados() {
    this.estadoService.listarEstados().subscribe(
      estados => {
        this.estados = estados;
        this.datosSelectService.guardarEstados(estados);
      },
      error => {
        console.error('Error al obtener los estados', error);
      }
    )
  }
  obtenerTecnicos() {
    this.tecnicoService.listarTecnico().subscribe(
      tecnicos => {
        this.tecnicos = tecnicos;
        this.datosSelectService.guardarTecnicos(tecnicos)
      },
      error => {
        console.error('Error al obtener los tecnicos', error);
      }
    )
  }

  cargarPedido() {

    this.pedidoService.crearPedido(this.pedido).subscribe(
      () => {
        Swal.fire('Éxito', 'Pedido creado exitosamente', 'success');
        this.pedido = new Pedido();
      },
      error => {
        Swal.fire('Error', 'Hubo un problema al crear el pedido', 'error');
      }
    );
  }

}







