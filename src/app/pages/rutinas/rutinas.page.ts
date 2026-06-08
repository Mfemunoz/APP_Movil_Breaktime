import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterLink } from '@angular/router';

import {
  IonContent,
  IonHeader,
  IonTitle,
  IonToolbar,
  IonCard,
  IonCardHeader,
  IonCardTitle,
  IonCardContent,
  IonButtons,
  IonButton
} from '@ionic/angular/standalone';

@Component({
  selector: 'app-rutinas',
  templateUrl: './rutinas.page.html',
  styleUrls: ['./rutinas.page.scss'],
  standalone: true,
  imports: [
    CommonModule,

    IonContent,
    IonHeader,
    IonTitle,
    IonToolbar,

    IonCard,
    IonCardHeader,
    IonCardTitle,
    IonCardContent,

    IonButtons,
    IonButton,

    RouterLink
  ]
})
export class RutinasPage {

  rutinas = [
    {
      id: 1,
      categoria: '👀 Ojos',
      nombre: 'Descanso Visual'
    },
    {
      id: 2,
      categoria: '🧍 Cuello',
      nombre: 'Estiramiento Cuello'
    },
    {
      id: 3,
      categoria: '💺 Espalda',
      nombre: 'Movilidad Espalda'
    },
    {
      id: 4,
      categoria: '✋ Manos',
      nombre: 'Relajación Manos'
    }
  ];

  constructor(private router: Router) {}

  abrirRutina(id: number) {
    this.router.navigate(['/detalle-rutina', id]);
  }

  volverHome() {
    this.router.navigate(['/home']);
  }

}