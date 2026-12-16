import { ChangeDetectorRef, Component, inject, OnInit } from '@angular/core';
import { CategoryService } from '../../core/services/category-service';
import { ICategory } from '../../core/models/category.model';
import { RouterLink } from '@angular/router';
import { CategoryCard } from './category-card/category-card';

@Component({
  selector: 'app-category',
  imports: [RouterLink,CategoryCard],
  templateUrl: './category.html',
  styleUrl: './category.css',
})
export class Category implements OnInit {
  private _categoryService = inject(CategoryService);
  private _cdr = inject(ChangeDetectorRef);
  categories: ICategory[] = [];
  ngOnInit(): void {
    this._categoryService.getAllCategories().subscribe({
      next: (res) => {
        this.categories = res.data;
        this._cdr.detectChanges();
      },
      error: (err) => console.log(err),
    });
  }
}
