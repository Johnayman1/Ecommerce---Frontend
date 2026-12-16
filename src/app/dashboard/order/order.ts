import { ChangeDetectorRef, Component, inject, OnInit } from '@angular/core';
import { IOrder } from '../../core/models/order.model';
import { OrderService } from '../../core/services/order-service';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-order',
  imports: [CommonModule, FormsModule],
  templateUrl: './order.html',
  styleUrl: './order.css',
})
export class Order implements OnInit {
  orders: IOrder[] = [];
  filteredOrders: IOrder[] = [];

  loading = false;
  selectedStatus = 'All';

  statuses = [
    'pending',
    'preparing',
    'shipped',
    'delivered',
    'rejected',
    'cancelledByAdmin',
    'cancelledByUser',
    'refund',
  ];

  private _orderService = inject(OrderService);
  private cdr = inject(ChangeDetectorRef);

  ngOnInit(): void {
    this.getAllOrders();
  }

  getAllOrders(): void {
    this.loading = true;

    this._orderService.getAllOrders().subscribe({
      next: (res) => {
        this.orders = res.data;
        this.filteredOrders = [...this.orders];
        this.loading = false;
        console.log(this.orders);
        this.cdr.detectChanges();
      },
      error: (err) => {
        console.log(err);
        this.loading = false;
      },
    });
  }

  filterOrders(): void {
    if (this.selectedStatus === 'All') {
      this.filteredOrders = [...this.orders];
    } else {
      this.filteredOrders = this.orders.filter((order) => order.status === this.selectedStatus);
    }
  }

  getTotalItems(order: IOrder): number {
    return order.items.reduce((total, item) => total + item.quantity, 0);
  }

  updateOrderStatus(order: IOrder, status: string): void {
    this._orderService.updateStatus(order._id, status).subscribe({
      next: (res) => {
        order.status = status;
        alert('Order status updated successfully');
      },
      error: (err) => {
        alert(err.error?.message || 'Failed to update order status');
      },
    });
  }
}
