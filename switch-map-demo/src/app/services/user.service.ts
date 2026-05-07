import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
export interface User {
  id: number;
  name: string;
}

export interface Order {
  orderId: number;
  productName: string;
  amount: number;
}

export interface Cart {
  userId: number;
  itemsCount: number;
}

@Injectable({
  providedIn: 'root'
})
export class UserService {

 private baseUrl = 'http://localhost:8080'

  constructor(private http: HttpClient) { }

  //1. getUser
  getUser(): Observable<User> {
    return this.http.get<User>(`${this.baseUrl}/user`);
  }

  //2. get order

  getOrder(userId: number): Observable<Order[]> {
    return this.http.get<Order[]>(`${this.baseUrl}/orders/${userId}`);
  }

  //3. getCart

  getCart(userId: number): Observable<Cart> {
    return this.http.get<Cart>(`${this.baseUrl}/cart/${userId}`);
  }




  
}
