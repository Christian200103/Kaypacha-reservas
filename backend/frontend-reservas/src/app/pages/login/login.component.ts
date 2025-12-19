import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './login.component.html',
})
export class LoginComponent {
  email = '';
  password = '';
  error = '';

  constructor(
    private authService: AuthService,
    private router: Router
  ) {}

  login() {
  this.authService.login(this.email.trim(), this.password.trim()).subscribe({
    next: res => {
      console.log('LOGIN OK', res);
      alert('Login correcto');
      this.router.navigate(['/rooms']); // 👈 AQUÍ
    },
    error: err => {
      console.error(err);
      this.error = 'Credenciales incorrectas';
    },
  });
}
}
