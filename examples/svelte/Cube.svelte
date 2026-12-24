<script lang="ts">
  import { onMount } from "svelte";
  import { CUBE_THEMES, CubeView } from "@johnmorrisdotca/kyuubu";

  let box: HTMLElement;
  onMount(() => {
    const view = new CubeView(box, { size: 3, theme: CUBE_THEMES.paper });
    return () => view.destroy();
  });
</script>

<div bind:this={box} style="width: 320px; height: 320px; position: relative"></div>
