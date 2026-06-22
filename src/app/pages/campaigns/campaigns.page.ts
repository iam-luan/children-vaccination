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
  IonBadge
} from '@ionic/angular/standalone';

@Component({
  selector: 'app-campaigns',
  templateUrl: './campaigns.page.html',
  styleUrls: ['./campaigns.page.scss'],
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
    IonBadge
  ]
})
export class CampaignsPage {

  campaigns = [
    {
      name: 'Campanha Nacional Contra Influenza',
      audience: 'Crianças de 6 meses a 5 anos',
      period: '01/06/2026 até 31/07/2026',
      active: true
    },
    {
      name: 'Campanha de Atualização Vacinal',
      audience: 'Até 10 anos',
      period: '15/07/2026 até 15/08/2026',
      active: true
    }
  ];

}