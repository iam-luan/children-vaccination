import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import {
  IonContent,
  IonHeader,
  IonTitle,
  IonToolbar,
  IonCard,
  IonCardContent,
  IonCardHeader,
  IonCardTitle,
  IonBadge,
  IonProgressBar
} from '@ionic/angular/standalone';

@Component({
  selector: 'app-child-details',
  templateUrl: './child-details.page.html',
  styleUrls: ['./child-details.page.scss'],
  standalone: true,
  imports: [
    CommonModule,
    IonContent,
    IonHeader,
    IonTitle,
    IonToolbar,
    IonCard,
    IonCardContent,
    IonCardHeader,
    IonCardTitle,
    IonBadge,
    IonProgressBar
  ]
})
export class ChildDetailsPage {

  child = {
    name: 'Lucas',
    age: 4,
    progress: 0.8
  };

  vaccines = [
    {
      name: 'BCG',
      status: 'Aplicada'
    },
    {
      name: 'Hepatite B',
      status: 'Aplicada'
    },
    {
      name: 'Poliomielite',
      status: 'Aplicada'
    },
    {
      name: 'Tríplice Viral',
      status: 'Pendente'
    },
    {
      name: 'Hepatite A',
      status: 'Atrasada'
    }
  ];

}