<template>
  <IonPage>
    <IonContent class="ion-padding">
      <IonCard v-if="!showLoader" class="container-card">
        <IonCardHeader>
          <div class="header-control">
            <IonCardTitle>Detalles</IonCardTitle>
            <div style="width: 100%; display: flex; justify-content: end">
              <IonButton fill="clear" @click="confirm">
                <IonIcon slot="icon-only" :icon="arrowBack"></IonIcon>
              </IonButton>
            </div>
          </div>
        </IonCardHeader>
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
              v-for="item in desserts.fotosSolicitudHistorico"
              :key="item.id"
            >
              <img class="img-carrousel-control" :src="item.content" />
            </swiper-slide>
            <div class="swiper-pagination"></div>
          </swiper>
          <div class="ion-padding">
            <IonCardTitle> {{ desserts.descripcion }} </IonCardTitle>
            <IonCardSubtitle>Estatus : {{ desserts.estatus }}</IonCardSubtitle>
            <IonCardSubtitle
              >Fecha de Registro: {{ desserts.fecha }}</IonCardSubtitle
            >
          </div>
        </IonCardContent>
      </IonCard>
      <Loader v-else></Loader>
    </IonContent>
  </IonPage>
</template>

<script lang="ts" setup>
import {
  IonContent,
  IonPage,
  IonCard,
  IonCardContent,
  IonButton,
  IonCardHeader,
  IonCardTitle,
  IonIcon,
  IonCardSubtitle,
} from "@ionic/vue";
import { onMounted, ref } from "vue";
import { Swiper, SwiperSlide } from "swiper/vue";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import { Swiper as SwiperInstance } from "swiper/types";
import { Navigation, Pagination } from "swiper/modules";
import { SolicitudesHistoricoService } from "@/services/SolicitudesHistorico/SolicitudesHistorico";
import { modalController } from "@ionic/core";
import { arrowBack } from "ionicons/icons";
import Loader from "@/components/Loader/Loader.vue";

const props = defineProps({
  id: {
    type: [Number],
    required: true,
  },
});

const solicitudesHistoricoService = new SolicitudesHistoricoService();
const mySwiper = ref<SwiperInstance | null>(null);
const desserts: any = ref([]);
const showLoader: any = ref(false);

onMounted(() => {
  getSolicitudHistoricoById();
});

function getSolicitudHistoricoById() {
  if (props.id) {
    showLoader.value = true;
    solicitudesHistoricoService
      .findByIdAndEstatus(props.id)
      .then((response) => {
        desserts.value = response.data;
        showLoader.value = false;
      })
      .catch((e) => {
        console.log("Fatal " + e);
        showLoader.value = false;
      });
  }
}

const setSwiperInstance = (swiper: SwiperInstance) => {
  mySwiper.value = swiper;
};

const confirm = () => modalController.dismiss("confirm");
</script>

<style scoped>
@import "DetalleSolicitudHistorico.css";
</style>
