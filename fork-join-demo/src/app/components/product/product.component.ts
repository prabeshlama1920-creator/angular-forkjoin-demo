import { Component, OnInit } from '@angular/core';
import { Inventory, Product, ProductService, RelatedProduct, Review } from '../../services/product.service';
import { catchError, count, delay, finalize, forkJoin, of, retry } from 'rxjs';
import { CommonModule } from '@angular/common';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';


@Component({
  selector: 'app-product',
  standalone: true,
  imports: [CommonModule,MatProgressSpinnerModule],
  templateUrl: './product.component.html',
  styleUrl: './product.component.css'
})
export class ProductComponent implements OnInit {

  product!: Product | null;
  reviews: Review[] = [];
  relatedProducts: RelatedProduct[] = [];
  inventory!: Inventory | null;

  loading = true;

  constructor(private productService: ProductService) { }

  ngOnInit(): void {
    this.loadProduct();
  }

  loadProduct() {
    this.loading = true;

    forkJoin({

      // product API call
      product: this.productService.getProduct().pipe(
        retry({
          count: 2,
          delay: 10000
        }), catchError(
          error => {
            console.log('Product API Failed', error)
            return of(null);
          }
        )
      ),

      // review api call
      reviews: this.productService.getReviews().pipe(
        retry({
          count: 2,
          delay: 1000,
        }),
        catchError(error => {
          console.log("Review API failed", error);
          return of([]);
        }
        )
      ),

      // Inventory API call
      inventory: this.productService.getInventory().pipe(
        retry({
          count: 2,
          delay: 1000
        }), catchError(error => {
          console.log("Inventory Service is down");
          return of(null);
        })
      ),

      // similar product API
      similarProducts: this.productService.getRelatedProducts().pipe(
        retry({
          count: 2,
          delay: 1000,
        }),
        catchError(error => {
          console.log("Inventory API is failed", error);
          return of([]);
        })
      )
    }

    ).pipe(
      finalize(()=> {
        this.loading = false;
      })
    ).subscribe({
      next:(res) =>{
        this.product = res.product;
        this.reviews = res.reviews;
        this.inventory = res.inventory;
        this.relatedProducts = res.similarProducts;

        console.log("All APIs completed");
      },
      error: (error)=>{
        console.error("Fork join failed", error);
      }, complete: () => {
        console.log("Request completed");
      }
    })

  }

}
