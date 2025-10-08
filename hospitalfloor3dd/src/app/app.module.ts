import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { HttpClientModule } from '@angular/common/http';
import { AppComponent } from './app.component';
import { ThreeDFloorComponent } from './components/3d-floor/3d-floor.component'; // Importe seu componente

@NgModule({
  declarations: [
    // Declare seu novo componente aqui
  ],
  imports: [
    BrowserModule,
    HttpClientModule,
  ],
  providers: [],
  exports: [
  ],
  bootstrap: []
})
export class AppModule { }
