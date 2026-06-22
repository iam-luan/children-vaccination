import { Component } from '@angular/core';
import {
  IonHeader,
  IonToolbar,
  IonTitle,
  IonContent,
  IonCard,
  IonCardContent,
  IonCardHeader,
  IonCardTitle,
  IonList,
  IonItem,
  IonLabel,
  IonBadge
} from '@ionic/angular/standalone';

@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
  imports: [
    IonHeader,
    IonToolbar,
    IonTitle,
    IonContent,
    IonCard,
    IonCardContent,
    IonCardHeader,
    IonCardTitle,
    IonList,
    IonItem,
    IonLabel,
    IonBadge
  ]
})
export class HomePage {

  children = [
    {
      name: 'Lucas',
      age: 4,
      status: 'Atenção',
      completed: 8,
      pending: 1
    },
    {
      name: 'Sofia',
      age: 1,
      status: 'Em dia',
      completed: 5,
      pending: 0
    }
  ];

  campaigns = [
    {
      title: 'Campanha Influenza',
      audience: '6 meses a 5 anos'
    }
  ];

}