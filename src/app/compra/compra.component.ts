import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { produto } from '../service/produto.service';
import {MatInputModule} from '@angular/material/input';
import {MatFormFieldModule} from '@angular/material/form-field';
import {MatSelectModule} from '@angular/material/select';
import {MatButtonModule} from '@angular/material/button';
import {
  FormBuilder,
  ReactiveFormsModule,
  Validators
} from '@angular/forms';

@Component({
  selector: 'app-compra',
  standalone: true,
  imports: [CommonModule,
    ReactiveFormsModule,
    MatInputModule,
    MatFormFieldModule,
    MatSelectModule,
    MatButtonModule
  ],
  templateUrl: './compra.component.html',
  styleUrl: './compra.component.scss'
})
export class CompraComponent {
  compraForm: any;
  constructor(private fb: FormBuilder){
     this.compraForm = this.fb.group({
    nome:['',Validators.required],
    email:['',Validators.required],
    metodo:['PIX',Validators.required]
  });
  }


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
  continuarCompra():void{
    if(this.compraForm.invalid || !this.produto){
      this.compraForm.markAllAsTouched();
      return;
    }
    const dadosCompra = {
      idProduto: this.produto.id,
      ...this.compraForm.value
    };
    console.log('dados preparado para compra ',dadosCompra);
  }

}
