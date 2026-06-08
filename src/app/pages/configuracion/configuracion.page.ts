import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';

import {
  IonContent,
  IonHeader,
  IonTitle,
  IonToolbar,
  IonItem,
  IonLabel,
  IonToggle,
  IonSelect,
  IonSelectOption,
  IonButton
} from '@ionic/angular/standalone';

@Component({
  selector: 'app-configuracion',
  templateUrl: './configuracion.page.html',
  styleUrls: ['./configuracion.page.scss'],
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,

    IonContent,
    IonHeader,
    IonTitle,
    IonToolbar,

    IonItem,
    IonLabel,
    IonToggle,
    IonSelect,
    IonSelectOption,

    IonButton,

    RouterLink
  ]
})
export class ConfiguracionPage {

  intervalo = 45;

  vibracion = true;

  sonido = true;

  modoOscuro = false;

  cambiarTema() {

    document.body.classList.toggle(
      'dark',
      this.modoOscuro
    );

  }

}