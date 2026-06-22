import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

import {
  IonContent,
  IonHeader,
  IonTitle,
  IonToolbar,
  IonCard,
  IonCardContent,
  IonButton,
  IonProgressBar
} from '@ionic/angular/standalone';

@Component({
  selector: 'app-children',
  templateUrl: './children.page.html',
  styleUrls: ['./children.page.scss'],
  standalone: true,
  imports: [
    CommonModule,
    RouterLink,
    IonContent,
    IonHeader,
    IonTitle,
    IonToolbar,
    IonCard,
    IonCardContent,
    IonButton,
    IonProgressBar
  ]
})
export class ChildrenPage {

  children = [
    {
      id: 1,
      name: 'Lucas',
      age: 4,
      completed: 8,
      total: 10,
      status: 'Pendente'
    },
    {
      id: 2,
      name: 'Sofia',
      age: 1,
      completed: 10,
      total: 10,
      status: 'Em dia'
    }
  ];

}