import { Archivo } from "../Archivo/Archivo";
import { TipoPublicidad } from "../TipoPublicidad/TipoPublicidad";

export class Publicidad {
    id: number;
    titulo: string;
    subTitulos: string;
    descripcion: string;
    inicio: string;
    fin: string;
    status: boolean;
    idTipoPublicidad: TipoPublicidad;
    fotosPublicidadList: Archivo[];
}