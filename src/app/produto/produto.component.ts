import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';

import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';


import { ProdutoService, produto } from '../service/produto.service';

@Component({
  selector: 'app-produto',
  standalone: true,
  imports: [
    CommonModule,
    MatCardModule,
    MatButtonModule

  ],
  templateUrl: './produto.component.html',
  styleUrl: './produto.component.scss'
})
export class ProdutoComponent implements OnInit {

  produtos: produto[] = [];
  carregando = true;
  erro = '';

  constructor(
    private produtoService: ProdutoService,
    private router: Router
  ) { }

  ngOnInit(): void {
    this.listarProdutos();
  }

  listarProdutos(): void {

    this.produtoService.listarProdutos().subscribe({
      next: (dados) => {
        this.produtos = dados;
        this.carregando = false;
      },
      error: (erro) => {
        console.error('Erro ao carregar produtos', erro);
        this.erro = 'Não foi possível carregar os produtos.';
        this.carregando = false;
      }
    });

  }

  obterImagem(imagem: string): string {

    if (!imagem) {
      return '';
    }

    if (imagem.startsWith('data:image')) {
      return imagem;
    }

    return `data:image/jpeg;base64,${imagem}`;
  }

  comprar(produto: produto): void {

    this.router.navigate(['/compras'], {
      state: { produto: produto }
    });

  }

}
