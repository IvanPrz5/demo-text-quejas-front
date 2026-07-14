<template>
  <IonPage>
    <IonContent v-if="!showLoader" class="ion-padding">
      <Form ref="registerForm" class="register-container">
        <IonGrid>
          <IonRow>
            <IonCol size="12" class="title-container">
              <h1 class="title">Un nuevo Usuario!</h1>
              <p class="subtitle">Registrate para empezar!</p>
            </IonCol>
            <IonCol size="12">
              <Field
                name="nombre"
                v-model="usuario.nombre"
                v-slot="{ field, errorMessage }"
                :rules="[rules.requerido]"
              >
                <IonLabel>Nombre</IonLabel>
                <IonInput
                  v-bind="field"
                  placeholder="Nombre"
                  fill="outline"
                  :helper-text="errorMessage"
                ></IonInput>
              </Field>
            </IonCol>
            <IonCol size="12">
              <Field
                name="apPaterno"
                v-model="usuario.apPaterno"
                v-slot="{ field, errorMessage }"
                :rules="[rules.requerido]"
              >
                <IonLabel>Apellido Paterno</IonLabel>
                <IonInput
                  v-bind="field"
                  placeholder="Apellido Paterno"
                  fill="outline"
                  :helper-text="errorMessage"
                ></IonInput>
              </Field>
            </IonCol>

            <IonCol size="12">
              <Field
                name="apMaterno"
                v-model="usuario.apMaterno"
                v-slot="{ field, errorMessage }"
                :rules="[rules.requerido]"
              >
                <IonLabel>Apellido Materno</IonLabel>
                <IonInput
                  v-bind="field"
                  placeholder="Apellido Materno"
                  fill="outline"
                  :helper-text="errorMessage"
                ></IonInput>
              </Field>
            </IonCol>

            <IonCol size="12">
              <Field
                name="celular"
                v-model="usuario.celular"
                v-slot="{ field, errorMessage }"
                :rules="[rules.requerido]"
              >
                <IonLabel>Celular</IonLabel>
                <IonInput
                  v-bind="field"
                  placeholder="Celular"
                  fill="outline"
                  :helper-text="errorMessage"
                ></IonInput>
              </Field>
            </IonCol>

            <IonCol size="12">
              <Field
                name="username"
                v-model="usuario.username"
                v-slot="{ field, errorMessage }"
                :rules="[rules.requerido]"
              >
                <IonLabel>Nombre de Usuario</IonLabel>
                <IonInput
                  v-bind="field"
                  placeholder="Nombre de Usuario"
                  fill="outline"
                  :helper-text="errorMessage"
                ></IonInput>
              </Field>
            </IonCol>

            <IonCol size="12">
              <Field
                name="email"
                v-model="usuario.email"
                v-slot="{ field, errorMessage }"
                :rules="[rules.requerido]"
              >
                <IonLabel>Email</IonLabel>
                <IonInput
                  v-bind="field"
                  placeholder="Email"
                  fill="outline"
                  :helper-text="errorMessage"
                ></IonInput>
              </Field>
            </IonCol>
            <IonCol size="12">
              <IonLabel>Contraseña</IonLabel>
              <Field
                name="password"
                v-model="usuario.password"
                v-slot="{ field, errorMessage }"
                :rules="[rules.requerido]"
              >
                <IonInput
                  v-bind="field"
                  type="password"
                  placeholder="Contraseña"
                  fill="outline"
                  :helper-text="errorMessage"
                >
                  <IonInputPasswordToggle slot="end"></IonInputPasswordToggle>
                </IonInput>
              </Field>
            </IonCol>
            <IonCol size="12">
              <IonButton
                shape="round"
                expand="block"
                class="sign-in-button"
                @click="register()"
                >Registrarse</IonButton
              >
            </IonCol>
            <IonCol size="12" class="social-icons">
              <IonIcon :icon="logoFacebook"></IonIcon>
              <IonIcon :icon="logoGoogle"></IonIcon>
              <IonIcon :icon="logoX"></IonIcon>
            </IonCol>
            <IonCol>
              <IonButton
                shape="round"
                expand="block"
                fill="outline"
                class="sign-up-button"
                @click="toLogin()"
                >Ya tengo una cuenta!</IonButton
              >
            </IonCol>
          </IonRow>
        </IonGrid>
      </Form>
    </IonContent>
    <Loader v-else></Loader>
    <IonChip v-if="showLabel" color="danger"
      >Por favor revisa tus credenciales.</IonChip
    >
  </IonPage>
</template>

<script setup lang="ts">
import { ref } from "vue";
import {
  IonContent,
  IonLabel,
  IonButton,
  IonCol,
  IonGrid,
  IonIcon,
  IonInput,
  IonInputPasswordToggle,
  IonPage,
  IonRow,
  IonChip,
} from "@ionic/vue";
import { Field, Form } from "vee-validate";
import { Usuario } from "@/classes/Usuarios/Usuario";
import { storeApp } from "@/store/app";
import { useRouter } from "vue-router";
import Rules from "@/utils/Rules/Rules";
import { AuthService } from "@/services/Auth/AuthService";
import { logoFacebook, logoGoogle, logoX } from "ionicons/icons";
import Loader from "@/components/Loader/Loader.vue";

const authService = new AuthService();

const appStore = storeApp();
const router = useRouter();
const rules = new Rules();

const usuario = ref<Usuario>(new Usuario());
const registerForm: any = ref(null);
const showLoader = ref(false);
const showLabel = ref(false);

async function register() {
  const { valid } = await registerForm.value.validate();
  if (valid) {
    showLoader.value = true;
    showLabel.value = false;
    usuario.value.initRole = "ROLE_USER_BZN";
    authService
      .register(usuario.value)
      .then((response) => {
        if (response.data.messageError) {
          showLabel.value = true;
        } else {
          appStore.setUsuarioState(response.data);
          router.push({ path: "/login" });
        }
        showLoader.value = false;
      })
      .catch((err) => {
        console.log(err);
      });
  }
}

function toLogin() {
  router.push({ path: "/login" });
}
</script>

<style scoped>
@import "Register.css";
</style>
