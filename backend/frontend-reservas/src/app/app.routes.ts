import { Routes } from '@angular/router';
import { RoomsComponent } from './pages/rooms/rooms.component';
import { ReserveComponent } from './pages/reserve/reserve.component';
import { MyReservationsComponent } from './pages/my-reservations/my-reservations.component';
import { LoginComponent } from './pages/login/login.component';
import { AdminReservationsComponent } from './pages/admin-reservations/admin-reservations.component';
export const routes: Routes = [
  { path: '', component: LoginComponent },
  { path: 'login', component: LoginComponent },
  { path: 'rooms', component: RoomsComponent },
  { path: 'reserve/:id', component: ReserveComponent },
  { path: 'my-reservations', component: MyReservationsComponent },
  { path: 'admin/reservations', component: AdminReservationsComponent },
  // 👇 RUTA COMODÍN (OBLIGATORIA)
  //{ path: '', redirectTo: 'rooms', pathMatch: 'full' },
];
