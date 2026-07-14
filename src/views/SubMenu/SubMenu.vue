<template>
  <IonPage>
    <SubMenuCards :id="props.id"></SubMenuCards>
  </IonPage>
</template>

<script lang="ts" setup>
import SubMenuCards from "@/components/SubMenu/SubMenuCards.vue";
import { IonPage } from "@ionic/vue";

const props = defineProps({
  id: {
    type: Number,
    required: true,
  },
});
</script>
