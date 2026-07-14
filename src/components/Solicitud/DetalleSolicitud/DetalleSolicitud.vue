<template>
  <IonPage>
    <IonContent>
      <IonCard v-if="!showLoader" class="container-card">
        <IonCardContent>
          <swiper
            ref="mySwiper"
            :modules="[Navigation, Pagination]"
            :slides-per-view="1"
            :space-between="10"
            pagination
            navigation
            class="mySwiper"
            @swiper="setSwiperInstance"
          >
            <swiper-slide
              v-for="item in desserts.fotosSolicitudList"
              :key="item.id"
            >
              <IonImg
                class="img-carrousel-control"
                :src="item.content"
              ></IonImg>
            </swiper-slide>
            <div class="swiper-pagination"></div>
          </swiper>
          <div class="ion-padding">
            <IonCardTitle> {{ desserts.descripcion }} </IonCardTitle>
            <IonCardSubtitle>Estatus : {{ desserts.estado }}</IonCardSubtitle>
            <IonCardSubtitle
              >Fecha de Registro: {{ desserts.fechaSolicitud }}</IonCardSubtitle
            >
          </div>
        </IonCardContent>
      </IonCard>
      <IonCard v-if="!showLoader">
        <IonCardHeader>
          <IonCardTitle>Historial</IonCardTitle>
        </IonCardHeader>

        <IonCardContent>
          <IonList class="list-control">
            <IonItem
              slot="header"
              v-for="item in dessertsHistorial"
              :key="item.id"
              class="item-list-control"
              id="open-modal"
              expand="block"
            >
              <IonLabel>
                <h3>{{ item.estatus }}</h3>
                <p>{{ item.descripcion }}</p>
                <p>Fecha de Atención : {{ item.fechaRegistro }}</p>
              </IonLabel>
              <IonIcon :icon="informationCircleOutline" slot="end"></IonIcon>
              <IonModal trigger="open-modal">
                <DetalleSolicitudHistorico
                  :id="item.id"
                ></DetalleSolicitudHistorico>
              </IonModal>
              <!-- <IonButton size="small">
                <IonIcon
                  slot="icon-only"
                  :icon="informationCircleOutline"
                ></IonIcon>
              </IonButton> -->
            </IonItem>
          </IonList>
        </IonCardContent>
      </IonCard>
      <Loader v-else></Loader>
    </IonContent>
  </IonPage>
</template>

<script lang="ts" setup>
import { Swiper, SwiperSlide } from "swiper/vue";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import { Swiper as SwiperInstance } from "swiper/types";
import { Navigation, Pagination } from "swiper/modules";
import { onMounted, ref } from "vue";
import { SolicitudService } from "@/services/Solicitud/SolicitudService";
import {
  IonCard,
  IonCardContent,
  IonCardHeader,
  IonCardSubtitle,
  IonCardTitle,
  IonContent,
  IonIcon,
  IonImg,
  IonItem,
  IonLabel,
  IonList,
  IonModal,
  IonPage,
} from "@ionic/vue";
import { informationCircleOutline } from "ionicons/icons";
import { SolicitudesHistoricoService } from "@/services/SolicitudesHistorico/SolicitudesHistorico";
import Loader from "@/components/Loader/Loader.vue";
import DetalleSolicitudHistorico from "../DetalleSolicitudHistorico/DetalleSolicitudHistorico.vue";

const props = defineProps({
  idSolicitud: {
    type: [Number],
    required: true,
  },
});
const solicitudService = new SolicitudService();
const solicitudesHistoricoService = new SolicitudesHistoricoService();
const mySwiper = ref<SwiperInstance | null>(null);
const desserts: any = ref([]);
const dessertsHistorial: any = ref([]);
const showLoader = ref(false);

onMounted(() => {
  getDetalleSolicitudById();
});

const setSwiperInstance = (swiper: SwiperInstance) => {
  mySwiper.value = swiper;
};

function getDetalleSolicitudById() {
  if (props.idSolicitud) {
    showLoader.value = true;
    solicitudService
      .findByIdAndEstatus(props.idSolicitud)
      .then((response) => {
        desserts.value = response.data;
        getHistorialByIdSolicitud();
      })
      .catch((e) => {
        console.log("Fatal " + e);
      });
  }
}

function getHistorialByIdSolicitud() {
  if (props.idSolicitud) {
    solicitudesHistoricoService
      .findByIdSolicitud(props.idSolicitud)
      .then((response) => {
        dessertsHistorial.value = response.data;
        showLoader.value = false;
      })
      .catch((e) => {
        console.log("Fatal " + e);
      });
  }
}
</script>

<style scoped>
@import "DetalleSolicitud.css";
</style>
