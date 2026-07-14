import { Publicidad } from "../Publicidad/Publicidad";
import { Solicitud } from "../Solicitud/Solicitud";

export class Archivo {
    id: number;
    contenido: any;
    tipoArchivo: string;
    status: boolean;
    idSolicitud: Solicitud;
    idPublicidad: Publicidad;
}