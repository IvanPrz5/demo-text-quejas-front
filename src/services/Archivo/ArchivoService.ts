import axios from "axios";
import { Crud } from "../Crud/Crud";

export class ArchivoService extends Crud {
  constructor() {
    super("Archivo");
  }

  async descargarArchivo(id: number) {
    return await axios({
      url: this.API_URL + "/descargarArchivo/" + id,
      method: "GET",
      responseType: "blob",
    });
  }
}
