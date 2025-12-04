import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { AuthService } from '../../services/auth.service';
import { ScoreService } from '../../services/score.service';

@Component({
  selector: 'app-profile',
  imports: [CommonModule, FormsModule],
  templateUrl: './profile.html',
  styleUrl: './profile.scss'
})
export class Profile {
  username = 'Admin';
  email = 'admin@angular-jeux.com';

  constructor(public authService: AuthService, public scoreService: ScoreService) { }
}
