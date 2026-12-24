<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref } from "vue";
import { CUBE_THEMES, CubeView } from "@johnmorrisdotca/kyuubu";

const box = ref<HTMLElement>();
let view: CubeView | undefined;
onMounted(() => {
  view = new CubeView(box.value!, { size: 3, theme: CUBE_THEMES.paper });
});
onBeforeUnmount(() => view?.destroy());
</script>

<template>
  <div ref="box" style="width: 320px; height: 320px; position: relative"></div>
</template>
