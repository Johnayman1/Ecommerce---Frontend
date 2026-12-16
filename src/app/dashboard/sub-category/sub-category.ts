import { ChangeDetectorRef, Component, inject, OnInit } from '@angular/core';
import { RouterLink } from '@angular/router';
import { SubCategoryCard } from './sub-category-card/sub-category-card';
import { ISubCategory } from '../../core/models/sub-category';
import { SubCategoryService } from '../../core/services/sub-category-service';

@Component({
  selector: 'app-sub-category',
  imports: [RouterLink,SubCategoryCard],
  templateUrl: './sub-category.html',
  styleUrl: './sub-category.css',
})
export class SubCategory implements OnInit{
  private _subCategoryService = inject(SubCategoryService);
  private _cdr = inject(ChangeDetectorRef);
  subCategories: ISubCategory[] = [];
  ngOnInit(): void {
    this._subCategoryService.getAllSubCategories().subscribe({
      next: (res) => {
        this.subCategories = res.data;
        this._cdr.detectChanges();
      },
      error: (err) => console.log(err),
    });
  }
}
