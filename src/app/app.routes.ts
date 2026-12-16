import { Routes } from '@angular/router';
export const routes: Routes = [
  {path:'', title:'Overview | CareerAtlas', loadComponent: () => import('./pages/overview').then(m => m.Overview)},
  {path:'applications', title:'Applications | CareerAtlas', loadComponent: () => import('./pages/applications').then(m => m.Applications)},
  {path:'pipeline', title:'Pipeline | CareerAtlas', loadComponent: () => import('./pages/pipeline').then(m => m.Pipeline)},
  {path:'interviews', title:'Interviews | CareerAtlas', loadComponent: () => import('./pages/interviews').then(m => m.Interviews)},
  {path:'insights', title:'Insights | CareerAtlas', loadComponent: () => import('./pages/insights').then(m => m.Insights)},
  {path:'**', redirectTo:''}
];
