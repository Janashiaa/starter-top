import { Routes } from '@angular/router';
import { Login } from './auth/login/login';
import { Forget } from './auth/forget/forget';
import { Layout } from './pages/layout/layout';
import { Home } from './pages/home/home';

export const routes: Routes = [
    { path: '', component: Login },
    { path: 'login', component: Login },
    { path: 'forget', component: Forget },

    {
        path: '',
        component: Layout,
        children: [
            { path: 'home', component: Home }
        ]
    },

    { path: '**', redirectTo: '' } 
];
