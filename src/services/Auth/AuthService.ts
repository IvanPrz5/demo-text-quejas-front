import axios from "axios";
import { Crud } from "@/services/Crud/Crud";
import { Usuario } from "@/classes/Usuarios/Usuario";

export class AuthService extends Crud {
  constructor() {
    super("Auth");
  }

  async login(credentials: Usuario) {
    return await axios.post(this.API_URL + "/login", credentials);
  }

  async register(credentials: Usuario) {
    return await axios.post(this.API_URL + "/register", credentials);
  }

  async generarSolicitudCambioPassword(email: string) {
    return await axios.post(this.API_URL + "/generarSolicitudCambioPassword", {
      email: email,
    });
  }
}
