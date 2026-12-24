import "@angular/compiler";
import { provideZonelessChangeDetection } from "@angular/core";
import { bootstrapApplication } from "@angular/platform-browser";
import { CubeComponent } from "./cube.component";

void bootstrapApplication(CubeComponent, { providers: [provideZonelessChangeDetection()] });
