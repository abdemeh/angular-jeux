import { Injectable, PLATFORM_ID, Inject } from '@angular/core';
import { Router } from '@angular/router';
import { BehaviorSubject } from 'rxjs';
import { isPlatformBrowser } from '@angular/common';

@Injectable({
    providedIn: 'root'
})
export class AuthService {
    private loggedIn = new BehaviorSubject<boolean>(false);
    isLoggedIn$ = this.loggedIn.asObservable();

    constructor(private router: Router, @Inject(PLATFORM_ID) private platformId: Object) {
        if (isPlatformBrowser(this.platformId)) {
            const stored = localStorage.getItem('isLoggedIn');
            if (stored === 'true') {
                this.loggedIn.next(true);
            }
        }
    }

    login(username: string, pass: string): boolean {
        if (username === 'admin' && pass === 'admin') {
            this.loggedIn.next(true);
            if (isPlatformBrowser(this.platformId)) {
                localStorage.setItem('isLoggedIn', 'true');
            }
            return true;
        }
        return false;
    }

    logout() {
        this.loggedIn.next(false);
        if (isPlatformBrowser(this.platformId)) {
            localStorage.removeItem('isLoggedIn');
        }
        this.router.navigate(['/login']);
    }

    isAuthenticated(): boolean {
        return this.loggedIn.value;
    }
}
