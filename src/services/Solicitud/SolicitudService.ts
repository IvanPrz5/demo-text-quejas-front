import { Crud } from "@/services/Crud/Crud";
import axios from "axios";

export class SolicitudService extends Crud {
  constructor() {
    super("Solicitud");
  }

  async saveSolicitud(formData: any) {
    return await axios.post(this.API_URL + "/saveSolicitud", formData, {
    });
  }

  /* async findByIdAndStatus(id: number) {
    return await axios.get(this.API_URL + "/findByIdAndStatus/" + id);
  } */

  async findAllByIdUsuarioAndStatus(idUsuario: number){
    return await axios.get(this.API_URL + "/findAllByIdUsuarioAndStatus/" + idUsuario);
}
}
