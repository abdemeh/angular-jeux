import { Injectable, PLATFORM_ID, Inject } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { isPlatformBrowser } from '@angular/common';

export interface GameScore {
    game: string;
    score: number;
    date: Date;
}

@Injectable({
    providedIn: 'root'
})
export class ScoreService {
    private scoresSubject = new BehaviorSubject<GameScore[]>([]);
    scores$ = this.scoresSubject.asObservable();

    constructor(@Inject(PLATFORM_ID) private platformId: Object) {
        this.loadScores();
    }

    private loadScores() {
        if (isPlatformBrowser(this.platformId)) {
            const stored = localStorage.getItem('gameScores');
            if (stored) {
                this.scoresSubject.next(JSON.parse(stored));
            }
        }
    }

    addScore(game: string, score: number) {
        const currentScores = this.scoresSubject.value;
        const newScore: GameScore = { game, score, date: new Date() };
        const updatedScores = [...currentScores, newScore];
        this.scoresSubject.next(updatedScores);
        if (isPlatformBrowser(this.platformId)) {
            localStorage.setItem('gameScores', JSON.stringify(updatedScores));
        }
    }

    getBestScore(game: string): number {
        const scores = this.scoresSubject.value.filter(s => s.game === game);
        return scores.length > 0 ? Math.max(...scores.map(s => s.score)) : 0;
    }

    getTotalScore(game: string): number {
        const scores = this.scoresSubject.value.filter(s => s.game === game);
        return scores.reduce((acc, curr) => acc + curr.score, 0);
    }
}
