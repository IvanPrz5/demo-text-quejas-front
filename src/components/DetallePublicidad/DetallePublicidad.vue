<template>
  <IonPage>
    <IonContent>
      <IonCard class="container-card">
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
              v-for="item in dessert.fotosPublicidadList"
              :key="item.id"
            >
              <IonImg class="img-carrousel-control" :src="item.content" />
            </swiper-slide>
            <div class="swiper-pagination"></div>
          </swiper>
          <div class="ion-padding">
            <IonCardTitle> {{ dessert.titulo }} </IonCardTitle>
            <IonCardSubtitle class="descripcion-anuncio">
              {{ dessert.descripcion }}
            </IonCardSubtitle>
          </div>
        </IonCardContent>
      </IonCard>
    </IonContent>
  </IonPage>
</template>

<script setup lang="ts">
import {
  IonCard,
  IonCardContent,
  IonCardSubtitle,
  IonCardTitle,
  IonContent,
  IonImg,
  IonPage,
} from "@ionic/vue";
import { Swiper, SwiperSlide } from "swiper/vue";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import { onMounted, ref } from "vue";
import { Swiper as SwiperInstance } from "swiper/types";
import { Navigation, Pagination } from "swiper/modules";
import { PublicidadService } from "@/services/Publicidad/PublicidadService";

const props = defineProps({
  idPublicidad: {
    type: String,
    required: true,
  },
});

const publicidadService = new PublicidadService();
const dessert: any = ref([]);
const mySwiper = ref<SwiperInstance | null>(null);

onMounted(() => {
  getDetallePublicidaById();
});

const setSwiperInstance = (swiper: SwiperInstance) => {
  mySwiper.value = swiper;
};

function getDetallePublicidaById() {
  if (props.idPublicidad) {
    publicidadService
      .findByIdAndEstatus(props.idPublicidad)
      .then((response) => {
        dessert.value = response.data;
      });
  }
}
</script>

<style>
@import "DetallePublicidad.css";
</style>
