import { Routes } from '@angular/router';
import {HomeComponent} from './componentes/home-component/home-component';
import {ComunidadComponent} from './componentes/comunidad-component/comunidad-component';
import {NosotrosComponent} from './componentes/nosotros-component/nosotros-component';
import {FuncionesComponent} from './componentes/funciones-component/funciones-component';
import {CafeteriasEventosComponent} from './componentes/cafeterias-eventos-component/cafeterias-eventos-component';
import {AccederComponent} from './componentes/acceder-component/acceder-component';
import {ContrasenaOlvidadaComponent} from './componentes/contrasena-olvidada-component/contrasena-olvidada-component';
import {CrearCuentaComponent} from './componentes/crear-cuenta-component/crear-cuenta-component';
import {
  PropietarioInterfazComponent
} from './componentes/propietario-interfaz-component/propietario-interfaz-component';
import {
  PropietarioRegistrarCafeteriaComponent
} from './componentes/propietario-registrar-cafeteria-component/propietario-registrar-cafeteria-component';
import {
  PropietarioRegistrarEventoComponent
} from './componentes/propietario-registrar-evento-component/propietario-registrar-evento-component';
import {MatchComponent} from './componentes/match-component/match-component';
import {CafeteriasComponent} from './componentes/cafeterias-component/cafeterias-component';
import {CafeteriaResenaComponent} from './componentes/cafeteria-resena-component/cafeteria-resena-component';
import {authGuard} from './guards/auth-guard';

export const routes: Routes = [
  // Publicas
  { path: '', component: HomeComponent, pathMatch: 'full' },
  { path: 'nosotros', component: NosotrosComponent },
  { path: 'comunidad', component: ComunidadComponent },
  { path: 'funciones', component: FuncionesComponent },
  { path: 'cafeteriaseventos', component: CafeteriasEventosComponent },
  { path: 'acceder', component: AccederComponent },
  { path: 'crearcuenta', component: CrearCuentaComponent },

  //PROPIETARIO
  {
    path: '',
    canActivate: [authGuard],
    data: { role: 'ROLE_PROPIETARIOCAFETERIA' },
    children: [
      { path: 'propietariointerfaz', component: PropietarioInterfazComponent },
      { path: 'propietarioregistrarcafeteria', component: PropietarioRegistrarCafeteriaComponent },
      { path: 'propietarioregistrarevento', component: PropietarioRegistrarEventoComponent },
    ]
  },

  //CONSUMIDOR
  {
    path: '',
    canActivate: [authGuard],
    data: { role: 'ROLE_CONSUMIDOR' },
    children: [
      { path: 'cafeterias', component: CafeteriasComponent },
      { path: 'cafeteria-resena/:id', component: CafeteriaResenaComponent },
    ]
  },

  // Cualquier otra URL desconocida -> pagina principal
  { path: '**', redirectTo: '' }
];
