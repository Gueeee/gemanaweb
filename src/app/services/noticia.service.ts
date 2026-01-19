import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { BehaviorSubject, Observable } from 'rxjs';
import { map, catchError, tap } from 'rxjs/operators';
import { of } from 'rxjs';

export interface Noticia {
  id: number;
  titulo: string;
  descricao: string;
  link: string;
  imagem?: string;
  dataCriacao: string;
}

@Injectable({
  providedIn: 'root'
})
export class NoticiaService {
  private noticias$ = new BehaviorSubject<Noticia[]>([]);
  private readonly API_URL = 'https://gemanaweb-server.onrender.com/api/noticias';

  constructor(private http: HttpClient) {
    this.carregarNoticias();
  }

  private carregarNoticias(): void {
    this.http.get<any>(this.API_URL)
      .pipe(
        map(response => response.data || []),
        catchError(error => {
          console.error('Erro ao carregar notícias:', error);
          return of([]);
        })
      )
      .subscribe(noticias => {
        this.noticias$.next(noticias);
      });
  }

  getNoticias(): Observable<Noticia[]> {
    return this.noticias$.asObservable();
  }

  adicionarNoticia(noticia: Omit<Noticia, 'id' | 'dataCriacao'>): Observable<boolean> {
    return this.http.post<any>(this.API_URL, noticia)
      .pipe(
        tap(response => {
          if (response.success) {
            this.carregarNoticias(); // Recarregar lista
          }
        }),
        map(response => response.success),
        catchError(error => {
          console.error('Erro ao adicionar notícia:', error);
          return of(false);
        })
      );
  }

  atualizarNoticia(id: number, noticia: Partial<Noticia>): Observable<boolean> {
    return this.http.put<any>(`${this.API_URL}/${id}`, noticia)
      .pipe(
        tap(response => {
          if (response.success) {
            this.carregarNoticias(); // Recarregar lista
          }
        }),
        map(response => response.success),
        catchError(error => {
          console.error('Erro ao atualizar notícia:', error);
          return of(false);
        })
      );
  }

  deletarNoticia(id: number): Observable<boolean> {
    return this.http.delete<any>(`${this.API_URL}/${id}`)
      .pipe(
        tap(response => {
          if (response.success) {
            this.carregarNoticias(); // Recarregar lista
          }
        }),
        map(response => response.success),
        catchError(error => {
          console.error('Erro ao deletar notícia:', error);
          return of(false);
        })
      );
  }

  obterNoticia(id: number): Observable<Noticia | null> {
    return this.http.get<any>(`${this.API_URL}/${id}`)
      .pipe(
        map(response => response.data || null),
        catchError(error => {
          console.error('Erro ao obter notícia:', error);
          return of(null);
        })
      );
  }

  //  Forçar atualização
  atualizarLista(): void {
    this.carregarNoticias();
  }
}
