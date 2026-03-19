export class Usuario {

    constructor(
        public id: number,
        public nombre: string
    ) {}

}

const usuario = new Usuario(1, "Oscar")
console.log(usuario)