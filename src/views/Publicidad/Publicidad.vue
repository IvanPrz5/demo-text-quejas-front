<template>
  <IonPage>
    <IonContent>
      <div v-if="showLoader == false" class="publicidad-container">
        <IonCard
          class="card"
          v-for="item in desserts"
          :key="item.id"
          @click="toDetallePromocion(item.id)"
        >
          <div class="option">
            <img class="icon" :src="item.iconoPublicidad" aria-hidden="false" />
          </div>
          <div
            class="gradient-bar"
            :style="{
              background: `linear-gradient(180deg, ${item.colorPublicidad} 0%, #6a2ea0 100%)`,
            }"
            aria-hidden="true"
          ></div>
          <div class="content">
            <img
              :src="item.fotoPublicidad"
              class="icon"
              width="24"
              height="24"
              aria-hidden="false"
            />
            <p class="text">
              <strong
                :style="{
                  color: `${item.colorPublicidad}`,
                }"
                >{{ item.tipoPublicidad }}</strong
              >
              <br />
              {{ item.descripcion.substr(0, 20) + "..." }}
            </p>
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
import { IonCard, IonContent, IonPage } from "@ionic/vue";
import router from "@/router";
import CardLoader from "@/components/Loader/CardLoader/CardLoader.vue";
import { onMounted, ref } from "vue";
import { PublicidadService } from "@/services/Publicidad/PublicidadService";
import { storeApp } from "@/store/app";

const publicidadService = new PublicidadService();

const appStore = storeApp();
const desserts: any = ref([]);
const showLoader = ref(false);

onMounted(() => {
  getAllPublicidad();
});

function getAllPublicidad() {
  if (appStore.usuario) {
    showLoader.value = true;
    publicidadService
      .findAllByStatus()
      .then((response) => {
        desserts.value = response.data;
        showLoader.value = false;
      })
      .catch((e) => {
        showLoader.value = false;
        console.log("Fatal " + e);
      });
  }
}

function toDetallePromocion(idPublicidad: number) {
  router.push({ name: "DetallePublicidad", params: { idPublicidad } });
}
</script>

<style scoped>
.publicidad-container {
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
  color: #6b7280;
  line-height: 1.2;
  margin: 0;
}

.text strong {
  font-size: medium;
  font-weight: 600;
}
</style>
