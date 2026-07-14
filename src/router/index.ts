import Home from "@/views/Home/Home.vue";
import Login from "@/views/Login/Login.vue";
import { createRouter, createWebHistory } from "@ionic/vue-router";
import Register from "@/views/Register/Register.vue";
import Solicitud from "@/views/Solicitud/SolicitudTable/SolicitudTable.vue";
import SubMenus from "@/views/SubMenu/SubMenu.vue";
import SolicitudForm from "@/views/Solicitud/SolicitudForm/SolicitudForm.vue";
import Publicidad from "@/views/Publicidad/Publicidad.vue";
import DetallePublicidad from "@/components/DetallePublicidad/DetallePublicidad.vue";
import DetalleSolicitud from "@/components/Solicitud/DetalleSolicitud/DetalleSolicitud.vue";
import DetalleSolicitudHistorico from "@/components/Solicitud/DetalleSolicitudHistorico/DetalleSolicitudHistorico.vue";
import UpdatePassword from "@/views/UpdatePassword/UpdatePassword.vue";
import Tramites from "@/views/Tramites/Tramites.vue";

const routes = [
  {
    path: "/",
    redirect: "/home",
  },
  {
    path: "/login",
    name: "Login",
    component: Login,
  },
  {
    path: "/register",
    name: "Register",
    component: Register,
  },
  {
    path: "/solicitud-cambio-password",
    name: "CambioPassword",
    component: UpdatePassword,
  },
  {
    path: "/",
    component: () => import("@/layout/Layout.vue"),
    children: [
      {
        path: "/home",
        name: "Home",
        component: Home,
      },
      {
        path: "/subMenus/:id",
        name: "SubMenus",
        props: true,
        component: SubMenus,
      },
      {
        path: "/solicitudForm/:idSubMenu",
        name: "Formulario",
        props: true,
        component: SolicitudForm,
      },
      {
        path: "/tramites",
        name: "Tramites",
        component: Tramites,
      },
      {
        path: "/solicitudes",
        name: "Solicitudes",
        component: Solicitud,
      },
      {
        path: "/publicidad",
        name: "publicidad",
        component: Publicidad,
      },
      {
        path: "/detallePublicidad/:idPublicidad",
        name: "DetallePublicidad",
        props: true,
        component: DetallePublicidad,
      },
      {
        path: "/detalleSolicitud/:idSolicitud",
        name: "DetalleSolicitud",
        props: true,
        component: DetalleSolicitud,
      },
      {
        path: "/detalleSolicitudHistorico/:id",
        name: "DetalleSolicitudHistorico",
        props: true,
        component: DetalleSolicitudHistorico,
      },
    ],
  },
];

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes,
});

router.beforeEach((to, _, next) => {
  if (to.matched.some((record) => record.meta.requiresAuth)) {
    if (localStorage.getItem("token") != undefined) {
      next();
    } else {
      next({ path: "/login" });
    }
  } else {
    next();
  }
});

export default router;
