import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
export interface produto{
  id?: number,
  nome?: string,
  descricao?: string,
  preco?: number,
  imagemOriginal:string

}
@Injectable({
  providedIn: 'root'
})
export class ProdutoService {
  private apiUrl = 'http://localhost:8080/produto';

  constructor( private http: HttpClient) { }

  listarProdutos():Observable<produto[]> {
    return this.http.get<produto[]>(this.apiUrl);
  }
}
