import { Routes } from '@angular/router'; // <- make sure this is here
import { HomeComponent } from './pages/home/home.component';
import { CreateComponent } from './pages/create/create.component';
import { ListPage } from './pages/list/list-page';
import { LoginComponent } from './pages/login/login.component';
import { RegisterComponent } from './pages/register/register';

export const routes: Routes = [
  { path: '', component: HomeComponent },
  { path: 'create', component: CreateComponent },
  { path: 'list', component: ListPage },
  { path: 'login', component: LoginComponent },
  { path: 'register', component: RegisterComponent } // new route
];
