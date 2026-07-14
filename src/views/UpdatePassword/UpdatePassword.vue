<template>
  <IonPage>
    <IonContent>
      <IonCard class="container-card" v-if="showLoader == false">
        <IonCardHeader class="title-card">
          <img class="control-candado" src="/assets/detective.gif" />
          <IonCardTitle>Confirma que eres tú.</IonCardTitle>
          <IonCardSubtitle>Enviaremos la solicitud a tu email.</IonCardSubtitle>
        </IonCardHeader>
        <IonCardContent>
          <Form ref="changePasswordForm">
            <IonGrid>
              <IonRow>
                <IonCol size="12">
                  <IonAlert></IonAlert>
                </IonCol>
                <IonCol
                  size="12"
                  style="display: flex; justify-content: center"
                >
                  <IonChip v-if="success" color="success">{{ msj }}</IonChip>
                  <IonChip v-if="error" color="danger">{{ msj }}</IonChip>
                </IonCol>
                <IonCol size="12">
                  <IonLabel>Email</IonLabel>
                  <Field
                    name="email"
                    v-model="email"
                    v-slot="{ field, errorMessage }"
                    :rules="[rules.requerido]"
                  >
                    <ion-input
                      v-bind="field"
                      placeholder="Email"
                      fill="outline"
                      class="input-control custom"
                      :helper-text="errorMessage"
                      style=""
                    ></ion-input>
                  </Field>
                </IonCol>
                <ion-col size="6">
                  <IonButton expand="block" color="danger" @click="toLogin()"
                    >Cancelar</IonButton
                  >
                </ion-col>
                <ion-col size="6">
                  <IonButton
                    expand="block"
                    color="success"
                    @click="generarSolicitudCambioPassword()"
                    >Enviar</IonButton
                  >
                </ion-col>
              </IonRow>
            </IonGrid>
          </Form>
        </IonCardContent>
      </IonCard>

      <div v-else>
        <Loader></Loader>
      </div>
    </IonContent>
  </IonPage>
</template>

<script lang="ts" setup>
import {
  IonAlert,
  IonButton,
  IonCard,
  IonCardContent,
  IonCardHeader,
  IonCardSubtitle,
  IonCardTitle,
  IonChip,
  IonCol,
  IonContent,
  IonGrid,
  IonInput,
  IonLabel,
  IonPage,
  IonRow,
} from "@ionic/vue";
import { Field, Form } from "vee-validate";
import Rules from "@/utils/Rules/Rules";
import { ref } from "vue";
import router from "@/router";
import { AuthService } from "@/services/Auth/AuthService";
import Loader from "@/components/Loader/Loader.vue";

const authService = new AuthService();

const rules = new Rules();
const changePasswordForm: any = ref(null);
const email = ref("");
const msj = ref("");
const error = ref(false);
const success = ref(false);
const showLoader = ref(false);

async function generarSolicitudCambioPassword() {
  const { valid } = await changePasswordForm.value.validate();
  showLoader.value = true;
  if (valid) {
    authService
      .generarSolicitudCambioPassword(email.value)
      .then((response) => {
        showLoader.value = false;
        if (response.data.message) {
          success.value = true;
          error.value = false;
          msj.value = response.data.message;
        } else {
          success.value = false;
          error.value = true;
          msj.value = response.data.messageError;
        }
      })
      .catch(() => {
        showLoader.value = false;
      });
  }
}

function toLogin() {
  router.push({ path: "/login" });
}
</script>

<style scoped>
.container-card {
  top: 20%;
  box-shadow: none !important;
  --box-shadow: none;
}

.title-card {
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
}

.control-candado {
  width: 180px;
}

.control-helper {
  color: rgb(168, 22, 22);
}
</style>
