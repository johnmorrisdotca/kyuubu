---
title: React、Vue、Svelte、Angular
section: how-to
order: 21
description: React、Vue、Svelte、Angular でキューブを回します。
---

React には専用のコンポーネント `<Kyuubu />` があります。ほかのフレームワークでは、コンポーネントを表示するときに `CubeView` を作り、外すときに破棄します。

## React

`cube.tsx`

```tsx
import { CUBE_THEMES } from "@johnmorrisdotca/kyuubu";
import { Kyuubu } from "@johnmorrisdotca/kyuubu/react";

export function Cube() {
  return <Kyuubu size={3} theme={CUBE_THEMES.paper} style={{ width: 320 }} />;
}
```

いつもどおりに表示します。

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

Vue の追加設定は要りません。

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

サーバーのようにページがない環境で読み込んでも、このパッケージは何も操作しません。表示はコンポーネントをマウントしたあとに作るので、サーバーでもレンダリングできます。Next.js の App Router では、コンポーネントのファイルを `"use client"` で始めます。
