import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ScoreService } from '../../services/score.service';

@Component({
  selector: 'app-tic-tac-toe',
  imports: [CommonModule],
  templateUrl: './tic-tac-toe.html',
  styleUrl: './tic-tac-toe.scss'
})
export class TicTacToe {
  board: string[] = Array(9).fill('');
  currentPlayer = 'X';
  winner: string | null = null;
  draw = false;

  constructor(private scoreService: ScoreService) { }

  makeMove(index: number) {
    if (!this.board[index] && !this.winner) {
      this.board[index] = this.currentPlayer;
      if (this.checkWinner()) {
        this.winner = this.currentPlayer;
        this.scoreService.addScore('TicTacToe', 50);
      } else if (this.board.every(cell => cell)) {
        this.draw = true;
      } else {
        this.currentPlayer = this.currentPlayer === 'X' ? 'O' : 'X';
      }
    }
  }

  checkWinner(): boolean {
    const lines = [
      [0, 1, 2], [3, 4, 5], [6, 7, 8],
      [0, 3, 6], [1, 4, 7], [2, 5, 8],
      [0, 4, 8], [2, 4, 6]
    ];
    return lines.some(line => {
      const [a, b, c] = line;
      return this.board[a] && this.board[a] === this.board[b] && this.board[a] === this.board[c];
    });
  }

  restart() {
    this.board = Array(9).fill('');
    this.currentPlayer = 'X';
    this.winner = null;
    this.draw = false;
  }
}
