import { Component, inject, ChangeDetectionStrategy } from '@angular/core';
import { DataService, Order } from '../../../services/data.service';
import { CurrencyPipe, DatePipe } from '@angular/common';

@Component({
  selector: 'app-order-list',
  standalone: true,
  imports: [CurrencyPipe, DatePipe],
  template: `
    <div class="space-y-6">
      <div class="flex justify-between items-center">
        <div>
          <h2 class="text-2xl font-bold text-gray-800">Quản lý Đơn hàng</h2>
          <p class="text-gray-500">Theo dõi và cập nhật trạng thái đơn hàng</p>
        </div>
      </div>

      <!-- Table -->
      <div class="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
        <table class="w-full text-left">
          <thead class="bg-gray-50 text-gray-500 font-medium text-xs uppercase tracking-wider">
            <tr>
              <th class="px-6 py-4">Mã đơn</th>
              <th class="px-6 py-4">Khách hàng</th>
              <th class="px-6 py-4">Ngày đặt</th>
              <th class="px-6 py-4">Tổng tiền</th>
              <th class="px-6 py-4">Trạng thái</th>
              <th class="px-6 py-4 text-right">Thao tác</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-gray-100">
            @for (order of orders(); track order.id) {
              <tr class="hover:bg-gray-50 transition-colors">
                <td class="px-6 py-4 font-medium text-primary">
                  {{ order.code }}
                </td>
                <td class="px-6 py-4 text-gray-900">
                  {{ order.customerName }}
                </td>
                <td class="px-6 py-4 text-gray-500">
                  {{ order.date | date:'dd/MM/yyyy' }}
                </td>
                <td class="px-6 py-4 font-medium text-gray-900">
                  {{ order.total | currency:'VND':'symbol':'1.0-0' }}
                </td>
                <td class="px-6 py-4">
                  <span [class]="getStatusClass(order.status)" class="px-3 py-1 rounded-full text-xs font-bold border">
                    {{ order.status }}
                  </span>
                </td>
                <td class="px-6 py-4 text-right">
                  <div class="relative inline-block text-left group">
                    <button class="text-gray-400 hover:text-gray-600">
                      <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 20 20"><path d="M10 6a2 2 0 110-4 2 2 0 010 4zM10 12a2 2 0 110-4 2 2 0 010 4zM10 18a2 2 0 110-4 2 2 0 010 4z"/></svg>
                    </button>
                    <!-- Dropdown on hover (CSS based for simplicity in Applet) -->
                    <div class="hidden group-hover:block absolute right-0 mt-0 w-48 bg-white rounded-md shadow-lg z-20 border border-gray-100">
                      <div class="py-1">
                        <button (click)="updateStatus(order.id, 'CONFIRMED')" class="block w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">Xác nhận</button>
                        <button (click)="updateStatus(order.id, 'COMPLETED')" class="block w-full text-left px-4 py-2 text-sm text-green-600 hover:bg-gray-100">Hoàn thành</button>
                        <button (click)="updateStatus(order.id, 'CANCELLED')" class="block w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-gray-100">Hủy đơn</button>
                      </div>
                    </div>
                  </div>
                </td>
              </tr>
            }
          </tbody>
        </table>
      </div>
    </div>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class OrderListComponent {
  private dataService = inject(DataService);
  orders = this.dataService.orders;

  getStatusClass(status: string): string {
    switch (status) {
      case 'PENDING': return 'bg-yellow-50 text-yellow-700 border-yellow-200';
      case 'CONFIRMED': return 'bg-blue-50 text-blue-700 border-blue-200';
      case 'COMPLETED': return 'bg-green-50 text-green-700 border-green-200';
      case 'CANCELLED': return 'bg-red-50 text-red-700 border-red-200';
      default: return 'bg-gray-50 text-gray-700';
    }
  }

  updateStatus(id: string, status: Order['status']) {
    this.dataService.updateOrderStatus(id, status);
  }
}