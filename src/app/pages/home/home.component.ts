import { Component, OnInit, OnDestroy } from '@angular/core';
import { NoticiaService, Noticia } from '../../services/noticia.service';
import { CommonModule } from '@angular/common';
import { HeroComponent } from '../../components/hero/hero.component';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, HeroComponent],
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.scss']
})
export class HomeComponent implements OnInit, OnDestroy {

  noticias: Noticia[] = [];

  carouselIndex = 0;
  intervalId: any;

  gremistasBase = Array.from({ length: 20 }, (_, i) => ({
    id: i + 1,
    imagem: `assets/gremistas/${i + 1}.png`
  }));

  gremistas = [...this.gremistasBase, ...this.gremistasBase];

  faqItems = [
    {
      pergunta: 'Como o GEMA funciona?',
      resposta: 'O Grêmio Estudantil Madalena Antunes (GEMA) é a entidade máxima de representação dos estudantes do IFRN – Campus Ceará-Mirim. Trata-se de uma associação civil autônoma, sem fins lucrativos e sem vínculos partidários.',
      aberto: false
    },
    {
      pergunta: 'O que é a REGIF?',
      resposta: 'A Rede de Grêmios do IFRN (REGIF) é a entidade responsável por representar os grêmios estudantis de nível médio do Instituto Federal do Rio Grande do Norte.',
      aberto: false
    },
    {
      pergunta: 'O que é o Movimento Estudantil (ME)?',
      resposta: 'O Movimento Estudantil (ME) é uma forma de organização política protagonizada por estudantes secundaristas e universitários de diversas faixas etárias.',
      aberto: false
    },
    {
      pergunta: 'De onde vem nossos recursos financeiros?',
      resposta: 'O GEMA é uma entidade sem fins lucrativos. Os valores arrecadados provêm da venda de fardamentos, carteirinhas e produtos de eventos.',
      aberto: false
    },
    {
      pergunta: 'Existe uma lei que assegura o GEMA como entidade?',
      resposta: 'O GEMA existe graças ao direito garantido pela Lei nº 7.398/1985, a Lei do Grêmio Livre, que assegura aos estudantes a autonomia para se organizar.',
      aberto: false
    }
  ];

  constructor(private noticiaService: NoticiaService) {}

  ngOnInit(): void {
    this.carregarNoticias();
    this.iniciarCarousel();
  }

  ngOnDestroy(): void {
    if (this.intervalId) {
      clearInterval(this.intervalId);
    }
  }

  carregarNoticias(): void {
    this.noticiaService.getNoticias().subscribe(
      noticias => this.noticias = noticias
    );
  }

  iniciarCarousel(): void {
    this.intervalId = setInterval(() => {
      this.carouselIndex =
        (this.carouselIndex + 1) % this.gremistasBase.length;
    }, 4000);
  }

  toggleFaq(index: number): void {
    this.faqItems[index].aberto = !this.faqItems[index].aberto;
  }
}
