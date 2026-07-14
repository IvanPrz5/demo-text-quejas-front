<template>
  <IonContent v-if="optionsSubMenu.length > 0" class="ion-padding">
    <IonGrid :fixed="true">
      <IonRow>
        <IonCol v-for="item in optionsSubMenu" :key="item.id">
          <IonCard
            class="card-container"
            :style="{ backgroundColor: item.color }"
            @click="toPathForm(item)"
          >
          <IonCardContent class="content-card">
              <div>
                <div class="icon-container">
                  <img class="icon" :src="item.icon" />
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
    <!-- <IonButton @click="generateQRCode">PRUEBA DE BOTON</IonButton> -->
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
} from "@ionic/vue";
import { onMounted, ref } from "vue";
import { Menu } from "@/classes/Menu/Menu";
import { MenuService } from "@/services/Menu/MenuService";
import router from "@/router";
import Loader from "../Loader/Loader.vue";
///import { EstacionamientoService } from "@/services/Estacionamiento/EstacionamientoService";

const props = defineProps({
  id: {
    type: Number,
    required: true,
  },
});

const menuService = new MenuService();
//const estacionamientoService = new EstacionamientoService();

const optionsSubMenu = ref<Menu[]>([]);
const menuChange = ref<Menu>(new Menu());
const showLoader = ref(false);

onMounted(() => {
  getSubMenus();
});

function getSubMenus() {
  showLoader.value = true;
  menuService.findSubMenusByIdMenuRelacion(props.id)
    .then((response) => {
      showLoader.value = false;
      optionsSubMenu.value = response.data;
    })
    .catch(() => {
      showLoader.value = false;
    });
}

function toPathForm(item: Menu) {
  menuChange.value = item;
  router.push({ name: item.nombre, params: { idSubMenu: item.id } });
}

/* function generateQRCode(){
  estacionamientoService.generateQRCode().then(
    (response) => {
      console.log(response.data)
    }
  )
} */
</script>

<style scoped>
@import "SubMenuCards.css";
</style>
