import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

export interface Product {
  id: number;
  name: string;
  category: string;
  price: number;
}

export interface PageInfo {
  size: number;
  number: number;
  totalElements: number;
  totalPages: number;
}

export interface ProductPageResponse {
  content: Product[];
  page: PageInfo;
}

@Injectable({
  providedIn: 'root'
})
export class ProductsService {

  private baseUrl = 'http://localhost:8080/products';

  constructor(private http: HttpClient) {}

  getProducts(
    keyword: string,
    page: number,
    size: number,
    sortedBy: string,
    direction: string
  ): Observable<ProductPageResponse> {

    const params = new HttpParams()
      .set('keyword', keyword)
      .set('page', page)
      .set('size', size)
      .set('sortBy', sortedBy)   // ⚠️ FIX: must match backend
      .set('direction', direction);

    return this.http.get<ProductPageResponse>(this.baseUrl, { params });
  }
}