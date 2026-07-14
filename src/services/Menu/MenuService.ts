import { Crud } from "@/services/Crud/Crud";
import axios from "axios";

export class MenuService extends Crud {
  constructor() {
    super("Menu");
  }

  async findSubMenusByIdMenuRelacion(id: number) {
    return await axios.get(
      this.API_URL + "/findSubMenusByIdMenuRelacion/" + id
    );
  }

  async findByNombre(nombre: string) {
    return await axios.get(this.API_URL + "/findByNombre/" + nombre);
  }
}
