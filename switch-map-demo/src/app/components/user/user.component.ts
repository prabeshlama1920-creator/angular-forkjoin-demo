import { Component, OnInit } from '@angular/core';
import { Cart, Order, User, UserService } from '../../services/user.service';
import { catchError, count, delay, finalize, forkJoin, of, retry, switchMap } from 'rxjs';
import { MatProgressSpinner } from '@angular/material/progress-spinner';
import { CommonModule } from '@angular/common';



@Component({
  selector: 'app-user',
  standalone: true,
  imports: [CommonModule, MatProgressSpinner],
  templateUrl: './user.component.html',
  styleUrl: './user.component.css'
})
export class UserComponent implements OnInit {

  loading = true;

  user!: User;
  orders: Order[] = [];
  cart: Cart | null = null;

  constructor(private userService: UserService) {

  }

  ngOnInit(): void {
    this.loadUserCartOrderDetails();
  }


  loadUserCartOrderDetails() {
    this.loading = true;
    this.userService.getUser().pipe(
      //1. take user and make another API call
      switchMap((user: User) => {
        const userId = user.id;

        //2. fork joinfor other api call in parallel

        return forkJoin({

          // order api call
          orders: this.userService.getOrder(userId).pipe(
            retry(
              {
                count: 2,
                delay: 1000
              }
            ),
            catchError(error => {
              return of([]);
            })
          ),

          // cart api call

          cart: this.userService.getCart(userId).pipe(
            retry({
              count: 2,
              delay: 1000
            }
            ),
            catchError(error => {
              return of(null);
            })
          )


        });


      }
      ), finalize(()=>{
          this.loading = false;
        })
    ).subscribe({
      next: (res) => {
        this.cart = res.cart;
        this.orders = res.orders
      },
      error: (err) => {
        console.log("API error: ", err);
      }
    })
  }



}
