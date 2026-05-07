import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

export interface Product {
  id: number;
  name: string;
  price: number;
}

export interface Review {
  username: string;
  comment: string;
  rating: number;
}

export interface RelatedProduct {
  id: number;
  name: string;
}

export interface Inventory {
  available: boolean;
  quantity: number;
}

@Injectable({
  providedIn: 'root'
})
export class ProductService {

   private baseUrl = 'http://localhost:8080';

  constructor(private http: HttpClient) { }

    getProduct(): Observable<Product> {
    return this.http.get<Product>(
      `${this.baseUrl}/product/1`
    );
  }

   getReviews(): Observable<Review[]> {
    return this.http.get<Review[]>(
      `${this.baseUrl}/reviews/1`
    );
  }


  getRelatedProducts(): Observable<RelatedProduct[]> {
    return this.http.get<RelatedProduct[]>(
      `${this.baseUrl}/similar/1`
    );
  }

    getInventory(): Observable<Inventory> {
    return this.http.get<Inventory>(
      `${this.baseUrl}/inventory/1`
    );
  }

}
