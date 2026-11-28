import { Routes } from '@angular/router';
import { ProdutoComponent } from './produto/produto.component';
import { CompraComponent } from './compra/compra.component';

export const routes: Routes = [
  {path:'produtos',component:ProdutoComponent},
  {path:'compras',component:CompraComponent}
];
