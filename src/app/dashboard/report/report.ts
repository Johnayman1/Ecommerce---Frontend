import { CommonModule } from '@angular/common';
import { ChangeDetectorRef, Component, inject, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ReportService } from '../../core/services/report-service';
import { ISalesReport } from '../../core/models/report.model';

@Component({
  selector: 'app-report',
  imports: [CommonModule, FormsModule],
  templateUrl: './report.html',
  styleUrl: './report.css',
})
export class Report implements OnInit {
  report: ISalesReport | null = null;

  startDate = '';
  endDate = '';

  loading = false;
  errorMessage = '';
  private _reportService = inject(ReportService);
  private cdr = inject(ChangeDetectorRef);

  ngOnInit(): void {
    this.getSalesReport();
  }

  getSalesReport(): void {
    this.loading = true;
    this.errorMessage = '';

    this._reportService.getSalesReport(this.startDate, this.endDate).subscribe({
      next: (res) => {
        this.report = res.data?.[0] ?? {
          overallSales: [],
          topProducts: [],
          topUsers: [],
          monthlySales: [],
        };
        this.loading = false;
        this.cdr.detectChanges();
      },
      error: (err) => {
        console.log(err);
        this.errorMessage = 'Unable to load sales report.';
        this.loading = false;
      },
    });
  }

  get overallSales() {
    return this.report?.overallSales?.[0];
  }

  get maxMonthlyRevenue(): number {
    return Math.max(...(this.report?.monthlySales.map((s) => s.totalRevenue) ?? [0]), 1);
  }

  getMonthName(month: number): string {
    return new Date(2000, month - 1).toLocaleString('en', {
      month: 'short',
    });
  }

  resetFilters(): void {
    this.startDate = '';
    this.endDate = '';
    this.getSalesReport();
  }
}
