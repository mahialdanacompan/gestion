import { DatePipe } from "@angular/common";

export class Pedido {
  id_pedido: number =0;
  clave_ext: number = 0;
  fecha_inicio: Date = new Date(); 
  agenda:  Date = new Date(); 
  horaInicio: Date = new Date(); 
  horaFin: Date = new Date();
  observacionPed: string = '';
  precio:  | null = null;
  descripcionTrabajo: string = '';
  cliente: {
    id_cliente: number ;
    nombreCli: string;
    apellidoCli: string;
    telefono: string;
    celular: string;
    email: string;
    domicilio: {
      localidad: string;
      barrio: string;
      calle: string;
      altura: number;
      calle1: string;
      calle2: string;
      piso: string;
      observacionDom: string;
    }
  } = {
      id_cliente: 0,
      nombreCli: '',
      apellidoCli: '',
      telefono: '',
      celular: '',
      email: '',
      domicilio: {
        localidad: '',
        barrio: '',
        calle: '',
        altura: 0,
        calle1: '',
        calle2: '',
        piso: '',
        observacionDom: ''
      }
    };
  entidad: {
    id_entidad: number;
    nombreEnt: string;
  } = { id_entidad: 0, nombreEnt: '' };

  cargo: {
    id_cargo: number;
    nombreCargo: string;
  } = { id_cargo: 0, nombreCargo: '' };
  estado: {
    id_estado: number;
    nombreEsta: string;
  } = { id_estado: 0, nombreEsta: '' };
  producto: {
    id: number;
    tipo: string;
    modelo: string;
    serie: string;
    fecha_compra: Date 
    comercio_vendedor: string;
    falla: string;
    marca: {
      nombreMarca: string;
    }
  } = { id: 0, tipo: '', modelo: '', serie: '', fecha_compra: new Date(), comercio_vendedor: '', falla: '', marca: { nombreMarca: '' } };
  tecnico: {
    id_tecnico: number;
    nombreTec: string;
  } = { id_tecnico: 0, nombreTec: '' };

}
