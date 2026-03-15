import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../core/auth';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './register.html',
  styleUrl: './register.css'
})
export class RegisterComponent {
  name = '';
  username = '';
  email = '';
  password = '';
  bio = '';
  skillsInput = '';
  errorMessage = '';
  successMessage = '';
  suggestedUsername = '';
  isLoading = false;

  constructor(private authService: AuthService, private router: Router) {}

  onSubmit() {
    if (!this.name || !this.username || !this.email || !this.password || !this.bio) {
      this.errorMessage = 'All fields are required';
      return;
    }

    const skills = this.skillsInput
      .split(',')
      .map(s => s.trim())
      .filter(s => s.length > 0);

    if (skills.length === 0) {
      this.errorMessage = 'Please enter at least one skill';
      return;
    }

    this.isLoading = true;
    this.errorMessage = '';
    this.suggestedUsername = '';

    const data = {
      name: this.name,
      username: this.username,
      email: this.email,
      password: this.password,
      bio: this.bio,
      skills: skills
    };

    this.authService.register(data).subscribe({
      next: () => {
        this.isLoading = false;
        this.successMessage = 'Account created! Redirecting to login...';
        setTimeout(() => this.router.navigate(['/auth/login']), 2000);
      },
      error: (err) => {
        this.isLoading = false;
        this.errorMessage = err.error?.error || 'Registration failed.';
        if (err.error?.suggested_username) {
          this.suggestedUsername = err.error.suggested_username;
        }
      }
    });
  }

  useSuggestedUsername() {
    this.username = this.suggestedUsername;
    this.suggestedUsername = '';
  }
}
