import { HttpClient } from "@angular/common/http";
import { Injectable } from "@angular/core";
import { Observable } from "rxjs";



export interface Compra{
  idProduto?: number;
  nome?: string;
  email?: string;
  metodo?: string;
}
@Injectable({
  providedIn: 'root'
})
export class CompraService{
  private apiURL= 'http://localhost:8080/pagamento';

  constructor( private http: HttpClient){}

  salvarProduto(compra: Compra):Observable<any>{
    return this.http.post(this.apiURL,compra);
  }

}
