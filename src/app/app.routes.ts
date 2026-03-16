import { Routes } from '@angular/router';
import { LoginComponent } from './components/auth/login';
import { RegisterComponent } from './components/auth/register';
import { StoreComponent } from './components/store/store';
import { ProfileComponent } from './components/profile/profile';

export const routes: Routes = [
  // Sada je registracija prva stanica
  { path: '', redirectTo: 'register', pathMatch: 'full' }, 
  { path: 'login', component: LoginComponent },
  { path: 'register', component: RegisterComponent },
  { path: 'store', component: StoreComponent },
  { path: 'profile', component: ProfileComponent }
];