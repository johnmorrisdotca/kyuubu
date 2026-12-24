---
title: React, Vue, Svelte and Angular
section: how-to
order: 21
description: Turn a cube in React, Vue, Svelte or Angular.
---

React has a component of its own, `<Kyuubu />`. The others make a `CubeView` when the component mounts and destroy it when it goes.

## React

`cube.tsx`

```tsx
import { CUBE_THEMES } from "@johnmorrisdotca/kyuubu";
import { Kyuubu } from "@johnmorrisdotca/kyuubu/react";

export function Cube() {
  return <Kyuubu size={3} theme={CUBE_THEMES.paper} style={{ width: 320 }} />;
}
```

Mount it as usual.

```tsx
import { createRoot } from "react-dom/client";
import { Cube } from "./cube";

createRoot(document.getElementById("app")!).render(<Cube />);
```

## Vue

`Cube.vue`

```vue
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
```

```ts no-check
import { createApp } from "vue";
import Cube from "./Cube.vue";

createApp(Cube).mount("#app");
```

Vue needs no extra settings.

```js no-check
import vue from "@vitejs/plugin-vue";

export default { plugins: [vue()] };
```

## Svelte

`Cube.svelte` (Svelte 5)

```svelte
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
```

```ts no-check
import { mount } from "svelte";
import Cube from "./Cube.svelte";

mount(Cube, { target: document.getElementById("app")! });
```

## Angular

`cube.component.ts`

```ts no-check
import { afterNextRender, Component, type ElementRef, type OnDestroy, ViewChild } from "@angular/core";
import { CUBE_THEMES, CubeView } from "@johnmorrisdotca/kyuubu";

@Component({
  selector: "app-cube",
  template: `<div #box style="width: 320px; height: 320px; position: relative"></div>`,
})
export class CubeComponent implements OnDestroy {
  @ViewChild("box", { static: true }) private box!: ElementRef<HTMLElement>;
  private view?: CubeView;
  constructor() {
    afterNextRender(() => {
      this.view = new CubeView(this.box.nativeElement, { size: 3, theme: CUBE_THEMES.paper });
    });
  }
  ngOnDestroy() {
    this.view?.destroy();
  }
}
```

```ts no-check
import "@angular/compiler";
import { provideZonelessChangeDetection } from "@angular/core";
import { bootstrapApplication } from "@angular/platform-browser";
import { CubeComponent } from "./cube.component";

void bootstrapApplication(CubeComponent, { providers: [provideZonelessChangeDetection()] });
```

## Next.js, Nuxt, SvelteKit

The package touches nothing in the page when it is imported where there is no page, and the view is made only after the component mounts, so these components render on a server too. In Next.js's App Router the component file starts with `"use client"`.
