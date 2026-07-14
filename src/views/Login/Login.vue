<template>
  <IonPage>
    <IonContent v-if="!showLoader" class="ion-padding">
      <Form ref="loginForm" class="login-container">
        <IonGrid>
          <IonRow>
            <IonCol size="12" class="title-container">
              <img
                class="img-control"
                src="../../assets/logo atencion letras.png"
              />
              <h1 class="title">Bienvenido!</h1>
              <p class="subtitle">Accede para empezar!</p>
            </IonCol>
            <IonCol size="12">
              <IonLabel>Email</IonLabel>
              <Field
                name="email"
                v-model="usuario.email"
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
                  placeholder="Password"
                  fill="outline"
                  class="input-control custom"
                  :helper-text="errorMessage"
                >
                  <IonInputPasswordToggle slot="end"></IonInputPasswordToggle>
                </IonInput>
              </Field>
              <div class="label-contraseña">
                <label @click="toUpdatePassword()"
                  ><a class="link-control">¿Olvidaste tu contraseña? </a></label
                >
              </div>
            </IonCol>
            <IonCol size="12">
              <IonButton
                shape="round"
                expand="block"
                class="sign-in-button"
                @click="login()"
              >
                Acceder
              </IonButton>
            </IonCol>
            <IonCol>
              <IonButton
                shape="round"
                expand="block"
                fill="outline"
                class="sign-up-button"
                @click="toRegister()"
              >
                Registrarse
              </IonButton>
            </IonCol>
          </IonRow>
        </IonGrid>
      </Form>
    </IonContent>
    <Loader v-else></Loader>
  </IonPage>
</template>

<script lang="ts" setup>
import {
  IonButton,
  IonCol,
  IonGrid,
  IonInput,
  IonInputPasswordToggle,
  IonPage,
  IonLabel,
  IonContent,
  IonRow,
  isPlatform,
  alertController
} from "@ionic/vue";
/* import {
  NativeSettings,
  AndroidSettings,
  IOSSettings,
} from "capacitor-native-settings"; */
import { Form, Field } from "vee-validate";
import { onBeforeMount, ref } from "vue";
import { useRouter } from "vue-router";
import { storeApp } from "@/store/app";
import { AuthService } from "@/services/Auth/AuthService";
import Rules from "@/utils/Rules/Rules";
import { Usuario } from "@/classes/Usuarios/Usuario";
import Loader from "@/components/Loader/Loader.vue";

const authService = new AuthService();

const appStore = storeApp();
const router = useRouter();
const rules = new Rules();

const usuario = ref<Usuario>(new Usuario());
const loginForm: any = ref(null);
const isIOS = ref(false);
const isAndroid = ref(false);
const showLoader = ref(false);
const showLabel = ref(false);

onBeforeMount(() => {
  getPlataforma();
  /* if (currentPosition.value === null) {
    presentAlert();
  } */
});

async function login() {
  const { valid } = await loginForm.value.validate();
  if (valid) {
    showLoader.value = true;
    showLabel.value = false;
    authService
      .login(usuario.value)
      .then((response) => {
        if (response.data.messageError) {
          showLabel.value = true;
          presentAlert();
        } else {
          //ubication();
          localStorage.setItem("token", response.data.data.token);
          appStore.setUsuarioState(response.data.data.usuario);
          localStorage.setItem(
            "usuario",
            JSON.stringify(response.data.data.usuario)
          );
          router.push({ path: "/home" });
        }
        showLoader.value = false;
      })
      .catch(() => {
        showLoader.value = false;
        showLabel.value = true;
      });
  }
}

const presentAlert = async () => {
  const alert = await alertController.create({
    header: "Error",
    message: "Credenciales incorrectas.",
    buttons: ["Ok"],
  });

  await alert.present();
};

/* const presentAlert = async () => {
  const alert = await alertController.create({
    header: "Sin acceso a tu ubicación",
    message: "Por favor, enciende tu ubicacion.",
    buttons: [
      {
        text: "Entiendo",
        handler: () => {
          NativeSettings.open({
            optionAndroid: AndroidSettings.Location,
            //Revisar ubicacion en ios
            optionIOS: IOSSettings.App,
          });
        },
      },
    ],
  });

  await alert.present();
};
 */
function getPlataforma() {
  isIOS.value = isPlatform("ios");
  isAndroid.value = isPlatform("android");
  const so = isIOS.value ? "IOS" : "Android";
  localStorage.setItem("so", so);
  appStore.setPlataformaState(so);
}

function toUpdatePassword() {
  router.push({ path: "/solicitud-cambio-password" });
}

function toRegister() {
  router.push({ path: "/register" });
}
</script>

<style scoped>
@import "Login.css";
</style>
