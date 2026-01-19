import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { BehaviorSubject, Observable } from 'rxjs';
import { map, catchError } from 'rxjs/operators';
import { of } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private autenticado$ = new BehaviorSubject<boolean>(this.verificarAutenticacao());
  private usuario$ = new BehaviorSubject<string | null>(this.obterUsuario());
  
  private readonly API_URL = 'https://gemanaweb-server.onrender.com/api/auth';
  private readonly TOKEN_KEY = 'gema_token';
  private readonly USUARIO_KEY = 'gema_usuario';

  constructor(private http: HttpClient) {}

  private verificarAutenticacao(): boolean {
    return !!localStorage.getItem(this.TOKEN_KEY);
  }

  private obterUsuario(): string | null {
    return localStorage.getItem(this.USUARIO_KEY);
  }

  login(email: string, senha: string): Observable<boolean> {
    return this.http.post<any>(`${this.API_URL}/login`, { email, senha })
      .pipe(
        map(response => {
          if (response.success) {
            localStorage.setItem(this.TOKEN_KEY, 'authenticated');
            localStorage.setItem(this.USUARIO_KEY, email);
            this.autenticado$.next(true);
            this.usuario$.next(email);
            return true;
          }
          return false;
        }),
        catchError(error => {
          console.error('Erro no login:', error);
          return of(false);
        })
      );
  }

  logout(): void {
    localStorage.removeItem(this.TOKEN_KEY);
    localStorage.removeItem(this.USUARIO_KEY);
    this.autenticado$.next(false);
    this.usuario$.next(null);
  }

  estaAutenticado(): Observable<boolean> {
    return this.autenticado$.asObservable();
  }

  obterUsuarioAtual(): Observable<string | null> {
    return this.usuario$.asObservable();
  }

  verificarSeAutenticado(): boolean {
    return this.verificarAutenticacao();
  }
}
