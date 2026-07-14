import axios from "axios";
import { Crud } from "../Crud/Crud";

export class EstacionamientoService extends Crud {
  constructor() {
    super("Estacionamiento");
  }

  async generateQRCode(){
    return await axios.get(this.API_URL + "/generateQRCode");
  }
}
