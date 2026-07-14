<template>
  <!-- <IonMenu side="end" content-id="main-content">
    <ion-header>
      <ion-toolbar>
        <ion-title>Menu Content</ion-title>
      </ion-toolbar>
    </ion-header>
    <ion-content class="ion-padding">This is the menu content.</ion-content>
  </IonMenu> -->
  <IonPage id="main-content">
    <IonApp>
      <IonHeader>
        <IonToolbar>
          <p v-if="scannedData">Código escaneado: {{ scannedData }}</p>
          <IonTitle>{{ titleMenu }}</IonTitle>
          <IonButtons slot="end">
            <IonButton>
              <IonAvatar class="control-avatar">
                <img src="../assets/avatar.png" />
              </IonAvatar>
            </IonButton>
            <IonButton @click="openPopover($event)">
              <IonIcon
                :ios="ellipsisHorizontal"
                :md="ellipsisVertical"
              ></IonIcon>
            </IonButton>
            <IonPopover
              :is-open="popoverOpen"
              :event="event"
              @didDismiss="popoverOpen = false"
            >
              <IonContent>
                <IonItem>
                  <IonIcon
                    aria-hidden="true"
                    :icon="settingsOutline"
                    slot="start"
                  ></IonIcon>
                  <IonLabel>Ajustes</IonLabel>
                </IonItem>
              </IonContent>
              <IonContent>
                <IonItem @click="salir()">
                  <IonIcon
                    aria-hidden="true"
                    :icon="logOutOutline"
                    slot="start"
                  ></IonIcon>
                  <IonLabel>Salir</IonLabel>
                </IonItem>
              </IonContent>
            </IonPopover>
          </IonButtons>
        </IonToolbar>
      </IonHeader>
      <IonContent>
        <router-view></router-view>
      </IonContent>
      <IonFooter>
        <IonToolbar class="toolbar-control">
          <!-- <IonGrid> -->
          <div class="container-row">
            <div class="cols-control" size="3">
              <IonButton fill="clear" class="btn-control" @click="toHome">
                <div class="control-icon-label">
                  <IonIcon
                    slot="icon-only"
                    :icon="home"
                    :class="
                      isOptionSelected === '/home'
                        ? 'control-icon'
                        : 'control-icon-no-selected'
                    "
                  ></IonIcon>
                  <IonLabel
                    :class="
                      isOptionSelected === '/home'
                        ? 'control-label'
                        : 'control-label-no-selected'
                    "
                    >Inicio</IonLabel
                  >
                </div>
              </IonButton>
            </div>
            <div class="cols-control" size="3">
              <IonButton fill="clear" class="btn-control" @click="toPublicidad">
                <div class="control-icon-label">
                  <IonIcon
                    slot="icon-only"
                    :icon="pricetag"
                    :class="
                      isOptionSelected === '/publicidad'
                        ? 'control-icon'
                        : 'control-icon-no-selected'
                    "
                  >
                  </IonIcon>
                  <IonLabel
                    :class="
                      isOptionSelected === '/publicidad'
                        ? 'control-label'
                        : 'control-label-no-selected'
                    "
                    >Publicidad</IonLabel
                  >
                  <!-- aqui va estar eventos tambien -->
                </div>
              </IonButton>
            </div>
            <div class="cols-control" size="3">
              <IonButton fill="clear" class="btn-control" @click="toTramites">
                <div class="control-icon-label">
                  <IonIcon
                    slot="icon-only"
                    :icon="newspaperOutline"
                    :class="
                      isOptionSelected === '/tramites'
                        ? 'control-icon'
                        : 'control-icon-no-selected'
                    "
                  >
                  </IonIcon>
                  <IonLabel
                    :class="
                      isOptionSelected === '/tramites'
                        ? 'control-label'
                        : 'control-label-no-selected'
                    "
                    >Trámites</IonLabel
                  >
                </div>
              </IonButton>
            </div>
            <div class="cols-control" size="3">
              <IonButton
                fill="clear"
                class="btn-control"
                @click="toSolicitudes"
              >
                <div class="control-icon-label">
                  <IonIcon
                    slot="icon-only"
                    :icon="listOutline"
                    :class="
                      isOptionSelected === '/solicitudes'
                        ? 'control-icon'
                        : 'control-icon-no-selected'
                    "
                  >
                  </IonIcon>
                  <IonLabel
                    :class="
                      isOptionSelected === '/solicitudes'
                        ? 'control-label'
                        : 'control-label-no-selected'
                    "
                    >Solicitudes</IonLabel
                  >
                </div>
              </IonButton>
            </div>
          </div>
          <!-- </IonGrid> -->
        </IonToolbar>
      </IonFooter>
    </IonApp>
  </IonPage>
</template>

<script lang="ts" setup>
import {
  IonHeader,
  IonPage,
  IonTitle,
  IonToolbar,
  IonIcon,
  IonButtons,
  IonApp,
  IonButton,
  IonFooter,
  IonLabel,
  IonAvatar,
  IonPopover,
  IonContent,
  IonItem,
} from "@ionic/vue";
import {
  ellipsisHorizontal,
  ellipsisVertical,
  home,
  pricetag,
  newspaperOutline,
  settingsOutline,
  logOutOutline,
  listOutline,
} from "ionicons/icons";
import { useRouter } from "vue-router";
import { storeApp } from "@/store/app";
import { onBeforeMount, ref } from "vue";
import { Usuario } from "@/classes/Usuarios/Usuario";

const router = useRouter();
const appStore = storeApp();

const popoverOpen = ref(false);
const event: any = ref(null);
const scannedData = ref<string | null>(null);
const isOptionSelected = ref("");
const titleMenu = ref("Inicio");

onBeforeMount(() => {
  appStore.setDrawerState(true);
  const so = localStorage.getItem("so");
  if (so != null) {
    appStore.setPlataformaState(so);
  }
  const token = localStorage.getItem("token");
  if (token != null) {
    const user = localStorage.getItem("usuario");
    if (user != null) {
      isOptionSelected.value = "/home";
      appStore.setUsuarioState(JSON.parse(user) as Usuario);
    }
  } else {
    router.push({ path: "/login" });
  }
});

function openPopover(e: Event) {
  event.value = e;
  popoverOpen.value = true;
}

function salir() {
  localStorage.clear();
  router.push({ path: "/login" });
  popoverOpen.value = false;
}

function toHome() {
  router.push({ path: "/home" });
  isOptionSelected.value = "/home";
  titleMenu.value = "Inicio";
}

function toPublicidad() {
  router.push({ path: "/publicidad" });
  isOptionSelected.value = "/publicidad";
  titleMenu.value = "Publicidad";
}

function toTramites() {
  router.push({ path: "/tramites" });
  isOptionSelected.value = "/tramites";
  titleMenu.value = "Trámites";
}

function toSolicitudes() {
  router.push({ path: "/solicitudes" });
  isOptionSelected.value = "/solicitudes";
  titleMenu.value = "Solicitudes";
}
</script>

<style scoped>
@import "Layout.css";
</style>

<!-- 
QRScanner.destroy();
document.body.style.opacity = '1'; // Restaurar visibilidad de fondo -->
