import { Component, Inject, PLATFORM_ID, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule, isPlatformBrowser } from '@angular/common';
import { ChuckService, ChuckJoke } from '../../services/chuck.service';
import { ScoreService } from '../../services/score.service';
import { finalize } from 'rxjs';

@Component({
  selector: 'app-chuck-jokes',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './chuck-jokes.html',
  styleUrl: './chuck-jokes.scss'
})
export class ChuckJokes implements OnInit {
  joke: ChuckJoke | null = null;
  loading = false;
  error = false;

  constructor(
    private chuckService: ChuckService,
    private scoreService: ScoreService,
    private cd: ChangeDetectorRef,
    @Inject(PLATFORM_ID) private platformId: Object
  ) { }

  ngOnInit() {
    this.loadJoke();
  }

  loadJoke() {
    if (isPlatformBrowser(this.platformId)) {
      this.loading = true;
      this.error = false;

      this.chuckService.getRandomJoke()
        .pipe(finalize(() => {
          this.loading = false;
          this.cd.detectChanges();
        }))
        .subscribe({
          next: (data) => {
            if (data) {
              this.joke = data;
              this.error = false;
              try {
                this.scoreService.addScore('Chuck', 10);
              } catch (e) {
                console.error('Error saving score:', e);
              }
            } else {
              this.error = true;
            }
          },
          error: (err) => {
            console.error('Failed to load joke', err);
            this.error = true;
          }
        });
    } else {
      // SSR fallback
    }
  }
}
