<template>
  <IonPage>
    <IonContent>
      <div v-if="showLoader == false" class="solicitud-container">
        <IonCard
          class="card"
          v-for="item in desserts"
          :key="item.folio"
          @click="toDetalleSolicitud(item.id)"
        >
          <div class="option">
            <img class="icon" :src="item.estadoIcon" aria-hidden="false" />
          </div>
          <div class="gradient-bar" aria-hidden="true"></div>
          <div class="content">
            <div class="text">
              <IonCardTitle class="strong">
                {{ item.descripcion.substr(0, 15) }}
              </IonCardTitle>
              <IonCardContent>
                {{ item.estado }}
                <br />
                {{ item.fechaGenera }}
              </IonCardContent>
            </div>
          </div>
        </IonCard>
      </div>
      <div v-else v-for="i in 6" :key="i" size="12">
        <CardLoader></CardLoader>
      </div>
    </IonContent>
  </IonPage>
</template>

<script setup lang="ts">
import {
  IonCard,
  IonCardContent,
  IonCardTitle,
  IonContent,
  IonPage,
} from "@ionic/vue";
// import { trashOutline } from "ionicons/icons";
import { SolicitudService } from "@/services/Solicitud/SolicitudService";
import { onMounted, ref } from "vue";
import { storeApp } from "@/store/app";
import CardLoader from "@/components/Loader/CardLoader/CardLoader.vue";
import router from "@/router";

const solicitudService = new SolicitudService();

const appStore = storeApp();
const desserts: any = ref([]);
const showLoader = ref(false);

onMounted(() => {
  getSolicitudes();
});

function getSolicitudes() {
  if (appStore.usuario) {
    showLoader.value = true;
    solicitudService
      .findAllByIdUsuarioAndStatus(appStore.usuario.id)
      .then((response) => {
        desserts.value = response.data;
        showLoader.value = false;
      })
      .catch((e) => {
        showLoader.value = false;
        console.log("FATAL " + e);
      });
  }
}

function toDetalleSolicitud(idSolicitud: number) {
  router.push({ name: "DetalleSolicitud", params: { idSolicitud } });
}
</script>

<style scoped>
.solicitud-container {
  display: flex;
  align-items: center;
  justify-content: center;
  flex-direction: column;
  padding: 15px;
}

.card {
  border-radius: 1rem;
  box-shadow: 0px 4px 12px rgba(0, 0, 0, 0.7);
  display: flex;
  align-items: center;
  padding: 1.5rem 0.5rem 1.5rem 0.5rem;
  max-width: 400px;
  width: 100%;
  gap: 1rem;
}

.option {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.25rem;
  min-width: 72px;
}

.gradient-bar {
  width: 5px;
  height: 80px;
  background: linear-gradient(180deg, #8387c7 0%, #323781 100%);
  border-radius: 0.75rem;
  flex-shrink: 0;
}

.content {
  display: flex;
  align-items: center;
  gap: 0.25rem;
  max-width: 220px;
}

.icon {
  width: 60px;
  height: 60px;
  flex-shrink: 0;
  /* filter: grayscale(100%) brightness(0.6); */
}

.text {
  padding-left: 10px;
  font-size: 0.75rem;
  line-height: 1.2;
  margin: 0;
}

.strong {
  font-weight: 700;
}
</style>
