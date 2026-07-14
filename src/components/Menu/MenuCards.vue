<template>
  <IonContent v-if="showLoader == false" class="ion-padding">
    <IonGrid :fixed="true">
      <IonRow>
        <IonCol size="12">
          <IonButton
            v-if="showBackButton"
            size="small"
            @click="regresarMenuAnterior()"
          >
            <IonIcon slot="icon-only" :icon="chevronBackOutline"></IonIcon>
          </IonButton>
        </IonCol>
        <IonCol v-for="item in optionsMenu" :key="item.id">
          <IonCard
            class="card-container"
            :style="{ backgroundColor: item.color }"
            @click="getSubMenus(item.nombre, item.id)"
          >
            <IonCardContent class="content-card">
              <div>
                <div class="icon-container">
                  <!-- @vue-ignore -->
                  <img class="icon" :src="item.archivo.content" />
                  <!-- <IonIcon class="icon" :icon="bug" size="large"></IonIcon> -->
                </div>
                <div class="title-container">
                  {{ item.nombre }}
                </div>
              </div>
            </IonCardContent>
          </IonCard>
        </IonCol>
      </IonRow>
    </IonGrid>
  </IonContent>
  <Loader v-else></Loader>
</template>

<!-- Menu Es el Home -->
<script lang="ts" setup>
import {
  IonCard,
  IonCardContent,
  IonCol,
  IonContent,
  IonGrid,
  IonRow,
  /* IonPopover,
  IonLabel,
  IonList,
  IonItem, */
  IonIcon,
  IonButton,
} from "@ionic/vue";
import { chevronBackOutline } from "ionicons/icons";
import { onBeforeMount, ref } from "vue";
import { Menu } from "@/classes/Menu/Menu";
import { MenuService } from "@/services/Menu/MenuService";
import Loader from "../Loader/Loader.vue";
import router from "@/router";

const menuService = new MenuService();
const optionsMenu = ref<Menu[]>([]);
const showLoader = ref(false);
const showBackButton = ref(false);
const breadcrumbHistory = ref<
  Array<{ nombre: string; idMenu: number; options: Menu[] }>
>([]);
const currentMenu = ref<{ nombre: string; idMenu: number | null }>({
  nombre: "",
  idMenu: null,
});

onBeforeMount(() => {
  getMenu();
});

function getMenu() {
  showLoader.value = true;
  menuService
    .findAllByEstatus()
    .then((response) => {
      showBackButton.value = false;
      showLoader.value = false;
      optionsMenu.value = response.data;
    })
    .catch((e) => {
      showLoader.value = false;
      console.log("Fatal " + e);
    });
}

function getSubMenus(nombre: string, idMenu: number) {
  showLoader.value = true;

  // Guardar el menú actual en el historial antes de navegar
  if (currentMenu.value.idMenu !== null) {
    breadcrumbHistory.value.push({
      nombre: currentMenu.value.nombre,
      idMenu: currentMenu.value.idMenu,
      options: [...optionsMenu.value],
    });
  }

  menuService
    .findSubMenusByIdMenuRelacion(idMenu)
    .then((response) => {
      optionsMenu.value = response.data;
      currentMenu.value = { nombre, idMenu };

      if (response.data.length === 0) {
        router.push({ name: "Formulario", params: { idSubMenu: idMenu } });
      }
      showBackButton.value = true;
      showLoader.value = false;
    })
    .catch(() => {
      showLoader.value = false;
    });
}

// Implementa la función para regresar:
function regresarMenuAnterior() {
  if (breadcrumbHistory.value.length > 0) {
    const lastMenu = breadcrumbHistory.value.pop();
    if (lastMenu) {
      optionsMenu.value = lastMenu.options;
      currentMenu.value = { nombre: lastMenu.nombre, idMenu: lastMenu.idMenu };
    }
  } else {
    // Si no hay historial, podrías volver al menú principal
    getMenu();
    currentMenu.value = { nombre: "", idMenu: null };
  }
}
</script>

<style scoped>
@import "MenuCards.css";
</style>
