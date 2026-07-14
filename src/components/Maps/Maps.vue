<template>
  <div ref="mapRef" class="map"></div>
</template>

<script lang="ts" setup>
import { storeApp } from "@/store/app";
import { onMounted, ref } from "vue";

const emits = defineEmits(['ubicationChange'])

const appStore = storeApp();
const mapRef = ref<HTMLElement | null>(null);
const maps = ref();
const marker = ref();

onMounted(() => {
  loadMap();
});

function loadMap() {
  if (mapRef.value && appStore.latitud && appStore.longitud) {
    const mapOptions = {
      center: { lat: appStore.latitud, lng: appStore.longitud },
      zoom: 15,
    };
    maps.value = new google.maps.Map(mapRef.value, mapOptions);

    marker.value = new google.maps.Marker({
      position: { lat: appStore.latitud, lng: appStore.longitud },
      map: maps.value,
      draggable: true,
      title: "Mi ubicación",
      icon: {
        url: "https://maps.google.com/mapfiles/ms/icons/red-dot.png",
        scaledSize: new google.maps.Size(30, 30), // Ajusta el tamaño del ícono
      },
    });

    marker.value.addListener("dragend", (event: any) => {
      const newPosition = {
        lat: event.latLng.lat(),
        lng: event.latLng.lng(),
      };
      emits("ubicationChange", newPosition)
    });

  } else {
    console.warn("mapRef.value no está disponible en este momento.");
  }
}
</script>

<style scoped>
.map {
  width: 100%;
  height: 55%;
}
</style>
