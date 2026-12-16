import { ChangeDetectorRef, Component, inject, OnInit } from '@angular/core';
import { TermsService } from '../../core/services/terms-service';
import { ITermsAndConditions } from '../../core/models/terms-conditions.model';

@Component({
  selector: 'app-terms-and-conditions',
  imports: [],
  templateUrl: './terms-and-conditions.html',
  styleUrl: './terms-and-conditions.css',
})
export class TermsAndConditions implements OnInit{
  private _termsService = inject(TermsService);
  private _cdr = inject(ChangeDetectorRef);

  terms! : ITermsAndConditions

  ngOnInit(): void {
    this._termsService.getAllTerms().subscribe({
      next: (res) => {
        this.terms = res.data;
        this._cdr.detectChanges();
      },
      error: (err) => console.log(err),
    })
  }

}
