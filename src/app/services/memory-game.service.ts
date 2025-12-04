import { Injectable } from '@angular/core';
import { BehaviorSubject, Subscription, timer } from 'rxjs';
import { takeWhile } from 'rxjs/operators';
import { ScoreService } from './score.service';

export interface Card {
    id: number;
    imagePath: string;
    isFlipped: boolean;
    isMatched: boolean;
}

@Injectable({
    providedIn: 'root'
})
export class MemoryGameService {
    private _cards = new BehaviorSubject<Card[]>([]);
    cards$ = this._cards.asObservable();

    private _score = new BehaviorSubject<number>(0);
    score$ = this._score.asObservable();

    private _moves = new BehaviorSubject<number>(0);
    moves$ = this._moves.asObservable();

    private _pairsMatched = new BehaviorSubject<number>(0);
    pairsMatched$ = this._pairsMatched.asObservable();

    private _totalPairs = new BehaviorSubject<number>(8);
    totalPairs$ = this._totalPairs.asObservable();

    private _timer = new BehaviorSubject<number>(-1);
    timer$ = this._timer.asObservable();

    private timerSubscription: Subscription | undefined;
    private gameStarted = false;
    private flippedCards: Card[] = [];
    private lockBoard = false;

    constructor(private scoreService: ScoreService) {
        this.initializeGame();
    }

    initializeGame() {
        this._score.next(0);
        this._moves.next(0);
        this._pairsMatched.next(0);
        this._timer.next(-1);

        this.gameStarted = false;
        this.flippedCards = [];
        this.lockBoard = false;
        this.stopTimer();
        this.generateCards();
    }

    private generateCards() {
        // Use local images
        const imagePaths = [
            'assets/images/1.png',
            'assets/images/2.png',
            'assets/images/3.png',
            'assets/images/4.png',
            'assets/images/5.png',
            'assets/images/6.png',
            'assets/images/7.png',
            'assets/images/8.png'
        ];

        let idCounter = 0;
        const initialCards: Card[] = [];

        imagePaths.forEach(path => {
            initialCards.push({ id: idCounter++, imagePath: path, isFlipped: false, isMatched: false });
            initialCards.push({ id: idCounter++, imagePath: path, isFlipped: false, isMatched: false });
        });

        for (let i = initialCards.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [initialCards[i], initialCards[j]] = [initialCards[j], initialCards[i]];
        }

        this._cards.next(initialCards);
    }

    flipCard(flippedCard: Card) {
        if (this.lockBoard || flippedCard.isFlipped || flippedCard.isMatched) {
            return;
        }

        this.startGame();

        const currentCards = this._cards.getValue();
        const cardIndex = currentCards.findIndex(card => card.id === flippedCard.id);
        if (cardIndex > -1) {
            currentCards[cardIndex].isFlipped = true;
            this._cards.next([...currentCards]);
            this.flippedCards.push(currentCards[cardIndex]);

            if (this.flippedCards.length === 2) {
                this._moves.next(this._moves.getValue() + 1);
                this.lockBoard = true;
                this.checkForMatch();
            }
        }
    }

    private checkForMatch() {
        const [card1, card2] = this.flippedCards;
        if (card1.imagePath === card2.imagePath) {
            this.handleMatch(card1, card2);
        } else {
            this.handleMismatch(card1, card2);
        }
    }

    private handleMatch(card1: Card, card2: Card) {
        const currentCards = this._cards.getValue();
        const index1 = currentCards.findIndex(c => c.id === card1.id);
        const index2 = currentCards.findIndex(c => c.id === card2.id);

        if (index1 > -1 && index2 > -1) {
            currentCards[index1].isMatched = true;
            currentCards[index2].isMatched = true;
            this._cards.next([...currentCards]);
            this._pairsMatched.next(this._pairsMatched.getValue() + 1);

            const newScore = this._score.getValue() + 100;
            this._score.next(newScore);
        }
        this.resetFlippedCards();
    }

    private handleMismatch(card1: Card, card2: Card) {
        setTimeout(() => {
            const currentCards = this._cards.getValue();
            const index1 = currentCards.findIndex(c => c.id === card1.id);
            const index2 = currentCards.findIndex(c => c.id === card2.id);

            if (index1 > -1 && index2 > -1) {
                currentCards[index1].isFlipped = false;
                currentCards[index2].isFlipped = false;
                this._cards.next([...currentCards]);

                this._score.next(Math.max(0, this._score.getValue() - 10));
            }

            this.resetFlippedCards();
        }, 1000);
    }

    private resetFlippedCards() {
        this.flippedCards = [];
        this.lockBoard = false;

        if (this._pairsMatched.getValue() === this._totalPairs.getValue()) {
            this.gameStarted = false;
            this.stopTimer();
            // Save score
            this.scoreService.addScore('Memory', this._score.getValue());
        }
    }

    startGame() {
        if (!this.gameStarted) {
            this.gameStarted = true;
            this.startTimer();
        }
    }

    private startTimer() {
        this.stopTimer();
        this.timerSubscription = timer(1000, 1000).pipe(
            takeWhile(() => this.gameStarted)
        ).subscribe(seconds => {
            this._timer.next(seconds + 1);
        });
    }

    private stopTimer() {
        if (this.timerSubscription) {
            this.timerSubscription.unsubscribe();
            this.timerSubscription = undefined;
        }
    }

    formatTime(seconds: number): string {
        if (seconds < 0) {
            return '--:--';
        }
        const minutes = Math.floor(seconds / 60);
        const remainingSeconds = seconds % 60;
        const paddedMinutes = String(minutes).padStart(2, '0');
        const paddedSeconds = String(remainingSeconds).padStart(2, '0');
        return `${paddedMinutes}:${paddedSeconds}`;
    }
}
