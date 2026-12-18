import { Routes } from '@angular/router';
import { BookingsPage } from './pages/bookings-page/bookings-page';
import { LoginPage } from './pages/login-page/login-page';
import { OverviewPage } from './pages/overview-page/overview-page';
import { PropertiesPage } from './pages/properties-page/properties-page';
import { PropertyFormPage } from './pages/property-form-page/property-form-page';
import { authGuard } from './services/auth.guard';

export const routes: Routes = [
  { path: 'login', component: LoginPage },
  { path: 'overview', component: OverviewPage, canActivate: [authGuard] },
  { path: 'properties', component: PropertiesPage, canActivate: [authGuard] },
  { path: 'properties/new', component: PropertyFormPage, canActivate: [authGuard] },
  { path: 'properties/:id/edit', component: PropertyFormPage, canActivate: [authGuard] },
  { path: 'bookings', component: BookingsPage, canActivate: [authGuard] },
  { path: '', redirectTo: 'overview', pathMatch: 'full' },
  { path: '**', redirectTo: 'overview' },
];