import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MemoryGameService } from '../../services/memory-game.service';

@Component({
  selector: 'app-memory-game',
  imports: [CommonModule],
  templateUrl: './memory-game.html',
  styleUrl: './memory-game.scss'
})
export class MemoryGame {
  constructor(public gameService: MemoryGameService) { }

  restart() {
    this.gameService.initializeGame();
  }
}
