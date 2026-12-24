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
