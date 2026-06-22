import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: 'home',
    loadComponent: () =>
      import('./home/home.page').then(m => m.HomePage),
  },
  {
    path: 'children',
    loadComponent: () =>
      import('./pages/children/children.page').then(m => m.ChildrenPage),
  },
  {
    path: 'campaigns',
    loadComponent: () =>
      import('./pages/campaigns/campaigns.page').then(m => m.CampaignsPage),
  },
  {
    path: 'child-details',
    loadComponent: () =>
      import('./pages/child-details/child-details.page').then(m => m.ChildDetailsPage),
  },
  {
    path: '',
    redirectTo: 'home',
    pathMatch: 'full',
  },
];