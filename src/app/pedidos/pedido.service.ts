import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable, catchError, throwError } from 'rxjs';
import { Pedido } from './pedido';
import { AuthService } from '../services/auth.service';

@Injectable({
  providedIn: 'root'
})
export class PedidoService {

  private urlEndpoint: string = 'http://localhost:8080/app/pedidos';

  constructor(private http: HttpClient, private authService: AuthService) { }

  private getHeaders() {
    const token = this.authService.getToken();
    return new HttpHeaders({
      'Authorization': `Bearer ${token}`
    });
  }


  listarPedidos(): Observable<Pedido[]> {
    return this.http.get<Pedido[]>(this.urlEndpoint, { headers: this.getHeaders() })
  }

  buscarPedidoPorId(id: number): Observable<Pedido> {
    return this.http.get<Pedido>(`${this.urlEndpoint}/${id}`, { headers: this.getHeaders() }).pipe(
      catchError(this.handleError)
    );
  }

  buscarPedidoPorClaveExterna(claveExterna: number): Observable<Pedido> {
    return this.http.get<Pedido>(`${this.urlEndpoint}/buscar/${claveExterna}`, { headers: this.getHeaders() }).pipe(
      catchError(this.handleError)
    );
  }
  private handleError(error: any): Observable<any> {
    console.error('Error al procesar la solicitud:', error);
    return throwError('Hubo un problema al procesar la solicitud. Por favor, inténtalo de nuevo más tarde.');
  }
  crearPedido(pedido: Pedido): Observable<Pedido> {
    const pedidoData = {
      claveExt: pedido.clave_ext,
      fecha_inicio: pedido.fecha_inicio,
      agenda: pedido.agenda,
      horaInicio: pedido.horaInicio,
      horaFin: pedido.horaFin,
      observacionPed: pedido.observacionPed,
      precio: pedido.precio,
      descripcionTrabajo: pedido.descripcionTrabajo,
      nombreCli: pedido.cliente.nombreCli,
      apellidoCli: pedido.cliente.apellidoCli,
      telefono: pedido.cliente.telefono,
      celular: pedido.cliente.celular,
      email: pedido.cliente.email,
      localidad: pedido.cliente.domicilio.localidad,
      barrio: pedido.cliente.domicilio.barrio,
      calle: pedido.cliente.domicilio.calle,
      altura: pedido.cliente.domicilio.altura,
      calle1: pedido.cliente.domicilio.calle1,
      calle2: pedido.cliente.domicilio.calle2,
      piso: pedido.cliente.domicilio.piso,
      observacionDom: pedido.cliente.domicilio.observacionDom,
      nombreEnt: pedido.entidad.nombreEnt,
      nombreCargo: pedido.cargo.nombreCargo,
      nombreEsta: pedido.estado.nombreEsta,
      tipo: pedido.producto.tipo,
      modelo: pedido.producto.modelo,
      serie: pedido.producto.serie,
      fecha_compra: pedido.producto.fecha_compra,
      comercio_vendedor: pedido.producto.comercio_vendedor,
      falla: pedido.producto.falla,
      nombreMarca: pedido.producto.marca.nombreMarca,
      nombreTec: pedido.tecnico.nombreTec

    };

    return this.http.post<Pedido>(this.urlEndpoint + '/crear', pedidoData, { headers: this.getHeaders() }).pipe(
      catchError(this.handleError)
    );
  }

  actualizarPedido(pedido: Pedido): Observable<Pedido> {
    const pedidoData = {
      claveExt: pedido.clave_ext,
      fecha_inicio: pedido.fecha_inicio,
      agenda: pedido.agenda,
      horaInicio: pedido.horaInicio,
      horaFin: pedido.horaFin,
      observacionPed: pedido.observacionPed,
      precio: pedido.precio,
      descripcionTrabajo: pedido.descripcionTrabajo,
      nombreCli: pedido.cliente.nombreCli,
      apellidoCli: pedido.cliente.apellidoCli,
      telefono: pedido.cliente.telefono,
      celular: pedido.cliente.celular,
      email: pedido.cliente.email,
      localidad: pedido.cliente.domicilio.localidad,
      barrio: pedido.cliente.domicilio.barrio,
      calle: pedido.cliente.domicilio.calle,
      altura: pedido.cliente.domicilio.altura,
      calle1: pedido.cliente.domicilio.calle1,
      calle2: pedido.cliente.domicilio.calle2,
      piso: pedido.cliente.domicilio.piso,
      observacionDom: pedido.cliente.domicilio.observacionDom,
      nombreEnt: pedido.entidad.nombreEnt,
      nombreCargo: pedido.cargo.nombreCargo,
      nombreEsta: pedido.estado.nombreEsta,
      tipo: pedido.producto.tipo,
      modelo: pedido.producto.modelo,
      serie: pedido.producto.serie,
      fecha_compra: pedido.producto.fecha_compra,
      comercio_vendedor: pedido.producto.comercio_vendedor,
      falla: pedido.producto.falla,
      nombreMarca: pedido.producto.marca.nombreMarca,
      nombreTec: pedido.tecnico.nombreTec
    };
  
    return this.http.put<Pedido>(`${this.urlEndpoint}/modificar/${pedido.id_pedido}`, pedidoData, { headers: this.getHeaders() }).pipe(
      catchError(this.handleError)
    );
  }
  


}