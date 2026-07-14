import { defineStore } from "pinia";
import {Usuario} from "@/classes/Usuarios/Usuario";
import { Menu } from "@/classes/Menu/Menu";

export const storeApp = defineStore("app", {
  state: () => {
    return {
      plataforma: '',
      usuario: null as Usuario | null,
      drawerState: false,
      menu: null as Menu | null,
      latitud: 0,
      longitud: 0
    };
  },

  actions: {
    setPlataformaState(so: string){
      this.plataforma = so;
    },
    setUsuarioState(data: Usuario) {
      this.usuario = data;
    },
    setDrawerState(state: boolean){
      this.drawerState = state;
    },
    setMenuState(menu: Menu){
      this.menu = menu;
    },
    setLatitud(lat: number){
      this.latitud = lat;
    },
    setLongitud(long: number){
      this.longitud = long;
    }
  },
});
