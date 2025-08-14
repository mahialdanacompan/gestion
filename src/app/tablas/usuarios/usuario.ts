
export class Usuario {
    nombre: string;
    apellido: string
    username: string;
    password: string;
    roles: string[]

    constructor(nombre: string, apellido: string, username: string, password: string, roles: string[]) {
        this.nombre = nombre;
        this.apellido = apellido;
        this.username = username;
        this.password = password;
        this.roles = [];
    }
}
