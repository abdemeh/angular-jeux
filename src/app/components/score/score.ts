import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ScoreService, GameScore } from '../../services/score.service';

@Component({
  selector: 'app-score',
  imports: [CommonModule],
  templateUrl: './score.html',
  styleUrl: './score.scss'
})
export class Score {
  scores: GameScore[] = [];

  constructor(private scoreService: ScoreService) {
    this.scoreService.scores$.subscribe(s => this.scores = s.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()).slice(0, 10));
  }
}
