import { Crud } from "@/services/Crud/Crud";
import axios from "axios";

export class PublicidadService extends Crud {
  constructor() {
    super("Publicidad");
  }

  async findAllByStatusAndIdUsuario(idUsuario: number) {
    return await axios.get(
      this.API_URL + "/findAllByStatusAndIdUsuario/" + idUsuario
    );
  }

  async findByIdAndEstatusAndIdUsuario(
    idPublicidad: number | string,
    idUsuario: number
  ) {
    return await axios.get(
      this.API_URL +
        "/findByIdAndStatusAndIdUsuario/" +
        idPublicidad +
        "/" +
        idUsuario
    );
  }

  async findAllByStatus() {
    return await axios.get(this.API_URL + "/findAllByFechasAndStatus");
  }

  async findByIdAndEstatus(idPublicidad: number | string) {
    return await axios.get(this.API_URL + "/findByIdAndStatus/" + idPublicidad);
  }
}
