import { Component, inject, ChangeDetectionStrategy } from '@angular/core';
import { DataService } from '../../../services/data.service';
import { CurrencyPipe, DecimalPipe } from '@angular/common';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CurrencyPipe, DecimalPipe],
  template: `
    <div class="space-y-6">
      <h2 class="text-2xl font-bold text-gray-800">Tổng quan</h2>
      
      <!-- Stats Grid -->
      <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
        <!-- Revenue Card -->
        <div class="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
          <div class="flex items-center justify-between mb-4">
            <h3 class="text-gray-500 font-medium">Tổng doanh thu</h3>
            <div class="p-2 bg-green-100 text-green-600 rounded-lg">
              <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
            </div>
          </div>
          <p class="text-3xl font-bold text-gray-900">{{ revenue() | currency:'VND':'symbol':'1.0-0' }}</p>
          <div class="mt-2 text-sm text-green-500 flex items-center">
            <svg class="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6"></path></svg>
            <span>+12.5% so với tháng trước</span>
          </div>
        </div>

        <!-- Orders Card -->
        <div class="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
          <div class="flex items-center justify-between mb-4">
            <h3 class="text-gray-500 font-medium">Đơn hàng</h3>
            <div class="p-2 bg-blue-100 text-blue-600 rounded-lg">
              <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"></path></svg>
            </div>
          </div>
          <p class="text-3xl font-bold text-gray-900">{{ totalOrders() }}</p>
          <div class="mt-2 text-sm text-gray-500">
            Tổng số đơn hàng toàn thời gian
          </div>
        </div>

        <!-- Warning Card -->
        <div class="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
          <div class="flex items-center justify-between mb-4">
            <h3 class="text-gray-500 font-medium">Cảnh báo kho</h3>
            <div class="p-2 bg-red-100 text-red-600 rounded-lg">
              <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"></path></svg>
            </div>
          </div>
          <p class="text-3xl font-bold text-gray-900">{{ lowStock() }}</p>
          <div class="mt-2 text-sm text-red-500 font-medium">
            Sản phẩm sắp hết hàng (< 5)
          </div>
        </div>
      </div>

      <!-- Quick Actions Placeholder -->
      <div class="bg-white p-6 rounded-xl shadow-sm border border-gray-100 mt-6">
        <h3 class="text-lg font-bold text-gray-800 mb-4">Thao tác nhanh</h3>
        <div class="flex gap-4">
          <button class="bg-primary text-white px-4 py-2 rounded-lg hover:bg-opacity-90">
             Đồng bộ Ngân hàng
          </button>
          <button class="bg-red-500 text-white px-4 py-2 rounded-lg hover:bg-opacity-90">
             Dừng nhận đơn (Khẩn cấp)
          </button>
        </div>
      </div>
    </div>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class DashboardComponent {
  private dataService = inject(DataService);
  
  revenue = this.dataService.totalRevenue;
  totalOrders = this.dataService.totalOrders;
  lowStock = this.dataService.lowStockCount;
}