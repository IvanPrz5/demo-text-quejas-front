<template>
  <IonPage class="page-container">
    <IonContent v-if="loaderMap">
      <Maps @ubicationChange="nuevaUbicacion"></Maps>
      <IonCard class="form-container">
        <IonCardTitle class="form-card-title">
          <!-- <div style="display: flex; justify-content: center; align-items: center"> -->
          <img :src="iconMenu" class="img-menu" />
          {{ titleMenu }}
          <!-- </div>  -->
        </IonCardTitle>
        <IonCardContent>
          <IonProgressBar :value="currentStep / totalSteps"></IonProgressBar>
          <!-- Contenedor del Stepper -->
          <Form ref="solicitudForm">
            <IonGrid>
              <IonRow class="stepper-container">
                <IonCol v-if="currentStep === 1">
                  <span>Ingrese la descripción de la solicitud</span>
                  <Field
                    name="descripcion"
                    v-model="solicitud.descripcion"
                    v-slot="{ field, errorMessage }"
                    :rules="[rules.requerido]"
                  >
                    <IonTextarea
                      v-bind="field"
                      fill="outline"
                      :helper-text="errorMessage"
                      :auto-grow="true"
                      :counter="true"
                      :maxlength="500"
                      class="custom"
                      :rows="4"
                    ></IonTextarea>
                  </Field>
                </IonCol>
                <IonCol size="12" v-if="currentStep === 2">
                  <div
                    v-if="appStore.plataforma === 'Android'"
                    style="display: flex; justify-content: center"
                  >
                    <IonButton @click="openModalFile()">
                      Subir Imágenes
                      <IonIcon slot="end" :icon="image"></IonIcon>
                    </IonButton>
                  </div>
                  <div v-else>
                    <input
                      type="file"
                      ref="fileInput"
                      @change="onChangeFile"
                      multiple
                      style="display: none"
                      accept="image/png, image/jpeg"
                    />
                    <IonButton @click="triggerFileInput">
                      Subir Imágenes
                      <IonIcon slot="end" :icon="image"></IonIcon>
                    </IonButton>
                  </div>
                  <IonGrid style="display: flex; gap: 2px">
                    <IonRow>
                      <IonCol
                        size="4"
                        v-for="(image, index) in imageArray"
                        :key="index"
                      >
                        <div class="image-control-delete">
                          <img
                            :src="image.content"
                            style="min-height: 50px; min-width: 50px"
                          />
                          <div class="icon-overlay" @click="removeImage(index)">
                            <IonIcon
                              :icon="trashOutline"
                              size="small"
                            ></IonIcon>
                          </div>
                        </div>
                      </IonCol>
                    </IonRow>
                  </IonGrid>
                </IonCol>
                <IonCol size="12" class="button-container">
                  <IonButton
                    @click="prevStep"
                    :disabled="currentStep === 1"
                    fill="outline"
                  >
                    Anterior
                  </IonButton>
                  <IonButton
                    @click="currentStep === totalSteps ? save() : nextStep()"
                    :color="currentStep === totalSteps ? 'success' : 'primary'"
                    fill="outline"
                    :disabled="!solicitudForm?.meta.valid"
                  >
                    {{ currentStep === totalSteps ? "Guardar" : "Siguiente" }}
                  </IonButton>
                </IonCol>
              </IonRow>
            </IonGrid>
          </Form>
        </IonCardContent>
      </IonCard>
      <IonModal
        :is-open="modalFiles"
        :initial-breakpoint="1"
        :breakpoints="[0, 1]"
      >
        <div class="block">
          <div style="display: flex">
            <div>
              <input
                type="file"
                ref="fileInput"
                @change="onChangeFile"
                multiple
                style="display: none"
                accept="image/png, image/jpeg"
              />
              <IonButton @click="triggerFileInput" color="warning">
                Galeria
                <IonIcon slot="end" :icon="folderOutline"></IonIcon>
              </IonButton>
            </div>
            <div v-if="appStore.plataforma === 'Android'">
              <IonButton
                @click="takeMultiplePicturesAndroid()"
                color="tertiary"
              >
                Camara
                <IonIcon slot="end" :icon="cameraOutline"></IonIcon>
              </IonButton>
            </div>
          </div>
        </div>
      </IonModal>
      <IonLoading
        :is-open="dialogSave"
        message="Guardando. Por favor espere"
      ></IonLoading>
      <!-- <IonCol size="12">
        <IonButton color="success" expand="block" @click="save">
          Guardar
        </IonButton>
      </IonCol> -->
    </IonContent>
    <Loader v-else></Loader>
  </IonPage>
</template>

<script lang="ts" setup>
import {
  IonButton,
  IonCard,
  IonCardContent,
  IonCol,
  IonGrid,
  IonRow,
  IonTextarea,
  IonContent,
  IonIcon,
  IonModal,
  alertController,
  IonLoading,
  IonPage,
  IonCardTitle,
  IonProgressBar,
  toastController,
} from "@ionic/vue";
import { cameraOutline, folderOutline, image } from "ionicons/icons";
import {
  Camera as CameraAndroid,
  CameraOptions as CameraOptionsAndroid,
} from "@ionic-native/camera";
//import { Camera, CameraResultType, CameraSource } from '@capacitor/camera'; /* IOS CAMERA */
import { onMounted, ref } from "vue";
import { SolicitudService } from "@/services/Solicitud/SolicitudService";
import { Solicitud } from "@/classes/Solicitud/Solicitud";
import { Field, Form } from "vee-validate";
import Rules from "@/utils/Rules/Rules";
import { storeApp } from "@/store/app";
import Maps from "@/components/Maps/Maps.vue";
import { Menu } from "@/classes/Menu/Menu";
import { MenuService } from "@/services/Menu/MenuService";
import { Geolocation } from "@capacitor/geolocation";
import {
  NativeSettings,
  AndroidSettings,
  IOSSettings,
} from "capacitor-native-settings";
import { App } from "@capacitor/app";
import { trashOutline } from "ionicons/icons";
import Loader from "@/components/Loader/Loader.vue";
import { useRouter } from "vue-router";
import { Capacitor } from "@capacitor/core";

const menuService = new MenuService();
const solicitudService = new SolicitudService();
const solicitud = ref<Solicitud>(new Solicitud());

const solicitudForm: any = ref(null);
const appStore = storeApp();
const rules = new Rules();
const imageArray: any = ref([]);
const fileInput = ref<HTMLInputElement | null>(null);
// const array: any = ref([]);
const dialogSave = ref(false);
const modalFiles = ref(false);
const titleMenu = ref<string>();
const subMenuSelected = ref<Menu>(new Menu());
const iconMenu: any = ref();
const idAreaAux: any = ref();
const loaderMap = ref(false);
const currentStep = ref(1);
const totalSteps = ref(2);
const router = useRouter();

const props = defineProps({
  idSubMenu: {
    type: Number,
    required: true,
  },
});

onMounted(() => {
  if (props.idSubMenu) {
    validateUbication();
    getSubMenuSelected(props.idSubMenu);
  }
});

async function validateUbication() {
  try {
    const position = await Geolocation.getCurrentPosition({
      enableHighAccuracy: true,
      timeout: 10000,
      maximumAge: 0,
    });
    appStore.setLatitud(position.coords.latitude);
    appStore.setLongitud(position.coords.longitude);
    if (appStore.latitud && appStore.longitud) {
      loaderMap.value = true;
    }
  } catch (error) {
    presentAlert();
  }
}

const presentAlert = async () => {
  const platform = Capacitor.getPlatform();
  if (platform === "web") {
    getWebAlert();
  } else {
    getMobileAlert();
  }
};

const getWebAlert = async () => {
  const alert = await alertController.create({
    header: "Ubicación no disponible en tu navegador.",
    message:
      "Se asignara una ubicación predeterminada, mueva el cursor rojo en el mapa para ajustarla.",
    buttons: /* getAlertButtons() */ [
      {
        text: "Continuar",
        handler: () => {
          appStore.setLatitud(17.0258144);
          appStore.setLongitud(-96.7179699);
          if (appStore.latitud && appStore.longitud) {
            loaderMap.value = true;
          }
        },
      },
    ],
  });

  await alert.present();
};

const getMobileAlert = async () => {
  const alert = await alertController.create({
    header: "Sin acceso a tu ubicación.",
    message: "Se asignara una ubicación predeterminada.",
    buttons: /* getAlertButtons() */ [
      {
        text: "Activar Ubicación",
        handler: () => {
          App.addListener("appStateChange", handleAppStateChange);
          NativeSettings.open({
            optionAndroid: AndroidSettings.Location,
            //Revisar ubicacion en ios
            optionIOS: IOSSettings.App,
          });
        },
      },
      {
        text: "Continuar",
        handler: () => {
          appStore.setLatitud(17.0258144);
          appStore.setLongitud(-96.7179699);
          if (appStore.latitud && appStore.longitud) {
            loaderMap.value = true;
          }
        },
      },
    ],
  });

  await alert.present();
};

function nextStep() {
  if (currentStep.value < totalSteps.value) {
    currentStep.value++;
  }
}

function prevStep() {
  if (currentStep.value > 1) {
    currentStep.value--;
  }
}

function handleAppStateChange(state: any) {
  if (state.isActive) {
    validateUbication();
    App.removeAllListeners();
  }
}

function openModalFile() {
  modalFiles.value = true;
}

function removeImage(index: number) {
  imageArray.value.splice(index, 1);
}

async function save() {
  if (
    appStore.latitud &&
    appStore.longitud &&
    appStore.usuario &&
    imageArray.value.length > 0
  ) {
    const { valid } = await solicitudForm.value.validate();
    if (valid) {
      dialogSave.value = true;
      solicitud.value.idMenu = subMenuSelected.value;
      solicitud.value.idArea = { id: idAreaAux.value };

      solicitud.value.idUsuario = appStore.usuario.id;
      solicitud.value.latitud = appStore.latitud;
      solicitud.value.longitud = appStore.longitud;
      solicitud.value.archivos = imageArray.value;

      solicitudService
        .saveSolicitud(solicitud.value)
        .then(() => {
          dialogSave.value = false;
          /* guardadoExito(
            "Se ha generado la solicitud",
            "Dirigete a solicitudes para mas información"
          ); */
          imageArray.value = [];
          solicitudForm.value.resetForm();
          router.push({ path: "/solicitudes" });
        })
        .catch(() => {
          dialogSave.value = false;
          guardadoExito("Error al guardar", "Por favor, intente otra vez");
        });
    }
  } else {
    if (imageArray.value.length < 1) {
      presentToast();
    }
  }
}

function getSubMenuSelected(id: number) {
  menuService
    .findByIdAndEstatus(id)
    .then((response) => {
      subMenuSelected.value = response.data;
      titleMenu.value = response.data.nombre;
      iconMenu.value = response.data.archivo.content;
      idAreaAux.value = response.data.area.id;
    })
    .catch((e) => {
      console.log("Fatal " + e);
    });
}

const triggerFileInput = () => {
  if (fileInput.value) {
    fileInput.value.click();
  }
};

function onChangeFile(event: any) {
  const input = event.target;
  let count = input.files.length;
  let index = 0;

  if (input.files) {
    while (count--) {
      const reader = new FileReader();
      reader.onload = (e) => {
        imageArray.value.push({
          content: e.target?.result as string,
        });
      };
      // array.value.push(input.files[index]);
      reader.readAsDataURL(input.files[index]);
      index++;
    }
  }
  modalFiles.value = false;
}

const takePictureAndroid = async () => {
  const options: CameraOptionsAndroid = {
    quality: 100,
    destinationType: CameraAndroid.DestinationType.DATA_URL,
    encodingType: CameraAndroid.EncodingType.JPEG,
    mediaType: CameraAndroid.MediaType.PICTURE,
  };

  try {
    const imageData = await CameraAndroid.getPicture(options);
    return "data:image/jpeg;base64," + imageData;
  } catch (error) {
    console.error(error);
  }
};

const takeMultiplePicturesAndroid = async () => {
  let continueCapturing = true;

  while (continueCapturing) {
    const image = await takePictureAndroid();
    if (image) {
      imageArray.value.push({
        content: image,
      });
    }
    continueCapturing = confirm("¿Quieres capturar otra foto?");
  }
  modalFiles.value = false;
};

const guardadoExito = async (headerMsg: string, bodyMsg: string) => {
  const alert = await alertController.create({
    header: headerMsg,
    message: bodyMsg,
    buttons: ["Aceptar"],
  });

  await alert.present();
};

function nuevaUbicacion(ubicacion: any) {
  solicitud.value.latitud = ubicacion.lat;
  solicitud.value.longitud = ubicacion.lng;
}

async function presentToast() {
  const toast = await toastController.create({
    message: "Las evidencias son obligatorias",
    duration: 2000,
    position: "bottom",
    color: "danger",
  });
  await toast.present();
}
</script>

<style scoped>
@import "SolicitudForm.css";
</style>
