import { Injectable } from '@angular/core';
import { Entidad } from '../tablas/entidad/entidad';
import { Cargo } from '../tablas/cargos/cargo';
import { Estado } from '../tablas/estados/estado';
import { Marca } from '../tablas/marcas/marca';
import { Tecnico } from '../tablas/tecnicos/tecnico';

@Injectable({
  providedIn: 'root'
})
export class DatosSelectService {


  entidades: Entidad[] = [];
  cargos: Cargo[] = [];
  marcas: Marca[] = [];
  estados: Estado[] = [];
  tecnicos: Tecnico[] = [];

  constructor() { }

  guardarEntidades(entidades: Entidad[]) {
    this.entidades = entidades;
  }
  guardarCargos(cargos:Cargo[]){
    this.cargos = cargos;
  }

  guardarMarcas(marcas:Marca[]){
    this.marcas=marcas;
  }
  guardarEstados(estados: Estado[]) {
    this.estados=estados;
  }
  guardarTecnicos(tecnicos:Tecnico[]){
    this.tecnicos=tecnicos;
  }
  obtenerTecnicosHabilitados(): Tecnico[] {
    return this.tecnicos.filter(tecnico => tecnico.habilitado);
  }
}
