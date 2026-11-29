import { Compra } from './../service/compra.service';
import { Component,inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { produto } from '../service/produto.service';
import {MatInputModule} from '@angular/material/input';
import {MatFormFieldModule} from '@angular/material/form-field';
import {MatSelectModule} from '@angular/material/select';
import {MatButtonModule} from '@angular/material/button';
import {MatSnackBar, MatSnackBarModule} from '@angular/material/snack-bar';
import {
  FormBuilder,
  ReactiveFormsModule,
  Validators
} from '@angular/forms';
import { CompraService } from '../service/compra.service';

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
  compraDoFormulario: Compra = {};
  private _snackBar = inject(MatSnackBar);
  constructor(private fb: FormBuilder, private compraService: CompraService){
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

    this.compraDoFormulario = {
    ...this.compraForm.value,
    idProduto: this.produto.id
    };
      // console.log('dados preparado para compra ',this.compraDoFormulario);
      this.compraService.salvarProduto(this.compraDoFormulario).subscribe({
    next: (result) => {
      this._snackBar.open(
        'Compra registrada com sucesso!',
        'OK'
      );
    },
    error: (erro) => {
      this._snackBar.open(
        'Não foi possível registrar a compra.',
        'Fechar'
      );
      console.error('Erro ao registrar compra:', erro);
    }
  });
  }

}
