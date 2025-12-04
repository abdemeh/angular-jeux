import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, catchError, of, timeout, retry } from 'rxjs';

export interface ChuckJoke {
    icon_url: string;
    id: string;
    url: string;
    value: string;
}

@Injectable({
    providedIn: 'root'
})
export class ChuckService {
    private apiUrl = 'https://api.chucknorris.io/jokes/random';

    constructor(private http: HttpClient) { }

    getRandomJoke(): Observable<ChuckJoke | null> {
        return this.http.get<ChuckJoke>(this.apiUrl).pipe(
            timeout(10000),
            retry(2),
            catchError(error => {
                console.error('Error fetching Chuck Joke:', error);
                return of(null);
            })
        );
    }
}
