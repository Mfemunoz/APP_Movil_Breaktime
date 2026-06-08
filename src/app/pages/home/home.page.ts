import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import {
  IonContent,
  IonHeader,
  IonTitle,
  IonToolbar,
  IonButton
} from '@ionic/angular/standalone';

import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-home',
  templateUrl: './home.page.html',
  styleUrls: ['./home.page.scss'],
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    IonContent,
    IonHeader,
    IonTitle,
    IonToolbar,
    IonButton,
    RouterLink
  ]
})
export class HomePage {

  tiempo = 45 * 60;

  intervalo: any;

  constructor() {}

  iniciar() {

    if (this.intervalo) {
      return;
    }

    this.intervalo = setInterval(() => {

      if (this.tiempo > 0) {
        this.tiempo--;
      } else {
        clearInterval(this.intervalo);
      }

    }, 1000);

  }

  pausar() {
    clearInterval(this.intervalo);
    this.intervalo = null;
  }

  reiniciar() {
    clearInterval(this.intervalo);
    this.intervalo = null;
    this.tiempo = 45 * 60;
  }

  get tiempoFormateado() {

    const minutos = Math.floor(this.tiempo / 60);

    const segundos = this.tiempo % 60;

    return `${minutos}:${segundos
      .toString()
      .padStart(2, '0')}`;
  }

}