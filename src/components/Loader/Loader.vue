<template>
  <IonBackdrop :visible="true"></IonBackdrop>
  <div class="ion-page">
    <IonContent>
      <div class="container-loader">
        <IonSpinner></IonSpinner>
      </div>
    </IonContent>
  </div>
</template>

<script setup lang="ts">
import { IonBackdrop, IonContent, IonSpinner } from "@ionic/vue";
</script>

<style scoped>
.container-loader {
  margin-top: 70%;
  display: flex;
  justify-content: center;
}

ion-backdrop {
  background: var(--ion-color-dark);
  opacity: 0.3;
}

ion-spinner {
  width: 50px;
  height: 50px;
}
</style>
