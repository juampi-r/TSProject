import { Usuario } from "./usuario.js";
export class ServicioUsuario {
    constructor() {
        this.usuarios = [];
    }
    agregar(usuario) {
        this.usuarios.push(usuario);
    }
    listar() {
        return this.usuarios;
    }
}
//# sourceMappingURL=serviciousuario.js.map