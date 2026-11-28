import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { produto } from '../service/produto.service';

@Component({
  selector: 'app-compra',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './compra.component.html',
  styleUrl: './compra.component.scss'
})
export class CompraComponent {

  produto: produto | null = history.state.produto;

  obterImagem(imagem: string): string {

    if (!imagem) {
      return '';
    }

    if (imagem.startsWith('data:image')) {
      return imagem;
    }

    return `data:image/jpeg;base64,${imagem}`;
  }

}
