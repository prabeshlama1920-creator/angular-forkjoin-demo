import { Component } from '@angular/core';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import {
  BehaviorSubject,
  debounceTime,
  distinctUntilChanged,
  switchMap
} from 'rxjs';

import { ProductsService, Product } from '../../services/products.service';

import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatSelectModule } from '@angular/material/select';
import { MatButtonModule } from '@angular/material/button';
import { MatPaginatorModule, PageEvent } from '@angular/material/paginator';

@Component({
  selector: 'app-products',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
    MatProgressSpinnerModule,
    MatButtonModule,
    MatPaginatorModule
  ],
  templateUrl: './products.component.html',
  styleUrl: './products.component.css'
})
export class ProductsComponent {

  // =========================
  // STATE
  // =========================
  products: Product[] = [];
  loading = false;

  currentPage = 0;
  pageSize = 5;
  totalElements = 0;

  // =========================
  // SEARCH
  // =========================
  searchControl = new FormControl('');

  // =========================
  // REACTIVE FILTER STATE
  // =========================
  private filterSubject = new BehaviorSubject({
    keyword: '',
    page: 0,
    size: 5,
    sortBy: 'price',
    direction: 'desc'
  });

  constructor(private productService: ProductsService) {

    // SEARCH STREAM
    this.searchControl.valueChanges.pipe(
      debounceTime(300),
      distinctUntilChanged()
    ).subscribe(value => {
      this.updateFilter({
        keyword: value || '',
        page: 0
      });
    });

    // MAIN API STREAM
    this.filterSubject.pipe(

      switchMap(filter => {

        this.loading = true;

        return this.productService.getProducts(
          filter.keyword,
          filter.page,
          filter.size,
          filter.sortBy,
          filter.direction
        );

      })

    ).subscribe({
      next: (res: any) => {

        this.products = res.content;

        this.currentPage = res.page.number;
        this.pageSize = res.page.size;
        this.totalElements = res.page.totalElements;

        this.loading = false;
      },
      error: (err) => {
        console.log('API Error:', err);
        this.loading = false;
      }
    });
  }

  // =========================
  // UPDATE STATE
  // =========================
  updateFilter(partial: any) {
    this.filterSubject.next({
      ...this.filterSubject.value,
      ...partial
    });
  }

  // =========================
  // PAGINATION EVENT (MATERIAL)
  // =========================
  onPageChange(event: PageEvent) {

    this.updateFilter({
      page: event.pageIndex,
      size: event.pageSize
    });

  }

  // =========================
  // SORT
  // =========================
  onSortChange(sortBy: string) {
    this.updateFilter({ sortBy, page: 0 });
  }

  toggleDirection() {
    const current = this.filterSubject.value.direction;

    this.updateFilter({
      direction: current === 'asc' ? 'desc' : 'asc',
      page: 0
    });
  }
}
