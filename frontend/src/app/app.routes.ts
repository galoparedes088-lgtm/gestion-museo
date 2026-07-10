import { Routes } from '@angular/router';
import { ExposicionesComponent } from './components/exposiciones/exposiciones.component';
import { ObrasComponent } from './components/obras/obras.component';
import { VisitantesComponent } from './components/visitantes/visitantes.component';
import { BoletosComponent } from './components/boletos/boletos.component';

export const routes: Routes = [
  { path: '', redirectTo: 'exposiciones', pathMatch: 'full' },
  { path: 'exposiciones', component: ExposicionesComponent },
  { path: 'obras', component: ObrasComponent },
  { path: 'visitantes', component: VisitantesComponent },
  { path: 'boletos', component: BoletosComponent }
];
