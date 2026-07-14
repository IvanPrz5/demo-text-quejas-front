<template>
  <IonPage>
    <IonContent>
      <IonCard>
        <img
          alt="Silhouette of mountains"
          src="https://impulso06.com/wp-content/uploads/2023/12/que-es-ajax-y-porque-es-tan-importante-en-el-desarrollo-web.png"
        />
        <IonCardHeader>
          <IonCardTitle>Próximamente</IonCardTitle>
        </IonCardHeader>

        <IonCardContent>
          Aún estamos trabajando, vuelve más tarde.
        </IonCardContent>
      </IonCard>
    </IonContent>
  </IonPage>
</template>

<script lang="ts" setup>
import {
  IonPage,
  IonContent,
  IonCard,
  IonCardHeader,
  IonCardTitle,
  IonCardContent,
} from "@ionic/vue";
</script>

<style scoped>
.container-card {
  display: flex;
  justify-content: center;
  align-items: center;
}
</style>
