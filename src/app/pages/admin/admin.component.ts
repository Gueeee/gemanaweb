import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';
import { NoticiaService, Noticia } from '../../services/noticia.service';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-admin',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './admin.component.html',
  styleUrls: ['./admin.component.scss']
})
export class AdminComponent implements OnInit {

  noticias: Noticia[] = [];
  titulo: string = '';
  descricao: string = '';
  link: string = '';
  editandoId: number | null = null;

  constructor(
    private authService: AuthService,
    private noticiaService: NoticiaService,
    private router: Router
  ) {}

  ngOnInit(): void {
    if (!this.authService.verificarSeAutenticado()) {
      this.router.navigate(['/login']);
      return;
    }

    this.noticiaService.getNoticias().subscribe(
      noticias => this.noticias = noticias
    );
  }

  adicionarNoticia(): void {
    if (!this.titulo || !this.link) {
      alert('Preencha todos os campos');
      return;
    }

    if (this.editandoId !== null) {
      this.noticiaService.atualizarNoticia(this.editandoId, {
        titulo: this.titulo,
        descricao: '', // Descrição não é mais usada, mas mantida no modelo para compatibilidade
        link: this.link
      }).subscribe({
        next: (sucesso) => {
          if (sucesso) {
            alert('Notícia atualizada com sucesso!');
            this.limparFormulario();
          } else {
            alert('Erro ao atualizar notícia');
          }
        },
        error: () => alert('Erro ao conectar com o servidor')
      });
    } else {
      this.noticiaService.adicionarNoticia({
        titulo: this.titulo,
        descricao: '', // Descrição não é mais usada
        link: this.link
      }).subscribe({
        next: (sucesso) => {
          if (sucesso) {
            alert('Notícia criada com sucesso!');
            this.limparFormulario();
          } else {
            alert('Erro ao criar notícia');
          }
        },
        error: () => alert('Erro ao conectar com o servidor')
      });
    }
  }

  editarNoticia(noticia: Noticia): void {
    this.titulo = noticia.titulo;
    this.descricao = noticia.descricao;
    this.link = noticia.link;
    this.editandoId = noticia.id;
  }

  deletarNoticia(id: number): void {
    if (confirm('Tem certeza que deseja deletar esta notícia?')) {
      this.noticiaService.deletarNoticia(id).subscribe({
        next: (sucesso) => {
          if (sucesso) {
            alert('Notícia deletada com sucesso!');
          } else {
            alert('Erro ao deletar notícia');
          }
        },
        error: () => alert('Erro ao conectar com o servidor')
      });
    }
  }

  limparFormulario(): void {
    this.titulo = '';
    this.descricao = '';
    this.link = '';
    this.editandoId = null;
  }

  logout(): void {
    this.authService.logout();
    this.router.navigate(['/']);
  }
}
