import { Routes } from '@angular/router';
import { Login } from './components/login/login';
import { Home } from './components/home/home';
import { Profile } from './components/profile/profile';
import { Score } from './components/score/score';
import { MemoryGame } from './components/memory-game/memory-game';
import { ChuckJokes } from './components/chuck-jokes/chuck-jokes';
import { TicTacToe } from './components/tic-tac-toe/tic-tac-toe';
import { AuthGuard } from './guards/auth.guard';

export const routes: Routes = [
    { path: 'login', component: Login },
    { path: 'home', component: Home, canActivate: [AuthGuard] },
    { path: 'profile', component: Profile, canActivate: [AuthGuard] },
    { path: 'score', component: Score, canActivate: [AuthGuard] },
    { path: 'memory-game', component: MemoryGame, canActivate: [AuthGuard] },
    { path: 'chuck-jokes', component: ChuckJokes, canActivate: [AuthGuard] },
    { path: 'tic-tac-toe', component: TicTacToe, canActivate: [AuthGuard] },
    { path: '', redirectTo: '/login', pathMatch: 'full' },
    { path: '**', redirectTo: '/login' }
];
