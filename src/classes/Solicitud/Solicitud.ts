//import { Archivo } from "../Archivo/Archivo";
import { Menu } from "../Menu/Menu";

export class Solicitud {
    id: number;
    latitud: number;
    longitud: number;
    descripcion: string;
    estado: string = "En proceso"
    fechaGenera: Date;
    status: boolean = true;
    idMenu: Menu;
    archivos: any;
    idArea: any
    idUsuario: any;
}