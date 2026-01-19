import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.scss']
})
export class LoginComponent {

  email: string = '';
  senha: string = '';
  erro: string = '';

  constructor(private authService: AuthService, private router: Router) {}

  login(): void {
    this.authService.login(this.email, this.senha).subscribe({
      next: (sucesso) => {
        if (sucesso) {
          this.router.navigate(['/admin']);
        } else {
          this.erro = 'Email ou senha inválidos';
        }
      },
      error: () => {
        this.erro = 'Erro ao conectar com o servidor';
      }
    });
  }
}
