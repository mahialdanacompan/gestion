export class Tecnico {
    id_tecnico: number;
    nombreTec: string;
    habilitado: boolean;


    constructor(id_tecnico: number, nombreTec: string, habilitado:boolean){
        this.id_tecnico = id_tecnico;
        this.nombreTec = nombreTec;
        this.habilitado = habilitado;
    }
}
