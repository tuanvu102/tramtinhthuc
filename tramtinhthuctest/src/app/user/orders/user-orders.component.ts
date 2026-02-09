import { Component, inject, signal, computed, ChangeDetectionStrategy } from '@angular/core';
import { DataService, Order } from '../../../services/data.service';
import { CurrencyPipe, DatePipe, CommonModule } from '@angular/common';

@Component({
  selector: 'app-user-orders',
  standalone: true,
  imports: [CurrencyPipe, DatePipe, CommonModule],
  template: `
    <div class="space-y-6 pb-20">
      <div class="flex justify-between items-end">
        <div>
          <h2 class="text-2xl font-bold text-gray-800">Quản Lý Đơn Hàng</h2>
          <p class="text-gray-500">Theo dõi hành trình đơn hàng & lịch hẹn</p>
        </div>
      </div>

      <!-- Tabs -->
      <div class="flex gap-2 border-b border-gray-200">
        <button (click)="activeTab.set('SERVICE')" 
          [class]="activeTab() === 'SERVICE' ? 'border-primary text-primary font-bold' : 'border-transparent text-gray-500'" 
          class="px-6 py-3 text-sm font-medium border-b-2 transition-all">
          Dịch Vụ
        </button>
        <button (click)="activeTab.set('PRODUCT')" 
          [class]="activeTab() === 'PRODUCT' ? 'border-accent text-accent font-bold' : 'border-transparent text-gray-500'" 
          class="px-6 py-3 text-sm font-medium border-b-2 transition-all">
          Sản Phẩm
        </button>
      </div>

      <!-- SERVICE LIST -->
      @if (activeTab() === 'SERVICE') {
        <div class="space-y-4">
          @for (order of serviceOrders(); track order.id) {
            <div class="bg-white rounded-xl shadow-sm border border-gray-100 p-6 flex flex-col md:flex-row justify-between gap-6">
              <div class="flex-1">
                 <div class="flex items-center gap-3 mb-2">
                    <span class="font-mono text-xs text-gray-400">#{{ order.code }}</span>
                    <span [class]="getServiceStatusClass(order.status)" class="text-xs font-bold px-2 py-0.5 rounded uppercase">
                      {{ getServiceStatusText(order.status) }}
                    </span>
                 </div>
                 <h3 class="font-bold text-gray-800 text-lg">{{ order.items?.[0]?.name }}</h3>
                 <div class="text-sm text-gray-600 mt-1">
                    <span class="font-bold">Chuyên gia:</span> {{ order.items?.[0]?.specialist }}
                 </div>
                 <div class="text-sm text-gray-600 mt-1">
                    <span class="font-bold">Thời gian:</span> {{ order.items?.[0]?.timeSlot }}
                 </div>
                 
                 <!-- Platform Info -->
                 @if (order.contactPlatform) {
                   <div class="mt-2 inline-flex items-center gap-2 px-3 py-1 bg-gray-50 rounded-lg border border-gray-200 text-xs text-gray-600">
                      <span class="font-bold">Nền tảng:</span> 
                      {{ order.contactPlatform }} ({{ order.contactHandle }})
                   </div>
                 }
              </div>

              <div class="flex flex-col items-end gap-3 min-w-[150px]">
                 <div class="text-lg font-bold text-accent">{{ order.total | currency:'VND':'symbol':'1.0-0' }}</div>
                 
                 @if (order.status === 'APPROVED') {
                    <!-- Logic: Redirect based on Platform -->
                    <a [href]="getPlatformLink(order)" target="_blank" class="bg-primary hover:bg-blue-700 text-white px-4 py-2 rounded-lg font-bold text-sm shadow-lg animate-bounce flex items-center gap-2">
                       <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z"></path></svg>
                       Vào Ca Xem
                    </a>
                 } @else if (order.status === 'PENDING_PAYMENT') {
                    <span class="text-xs text-red-500 font-bold">Chờ xác nhận thanh toán...</span>
                 }
              </div>
            </div>
          } @empty {
            <div class="text-center py-12 text-gray-400 italic">Bạn chưa đặt dịch vụ nào.</div>
          }
        </div>
      }

      <!-- PRODUCT LIST -->
      @if (activeTab() === 'PRODUCT') {
        <div class="space-y-6">
          @for (order of productOrders(); track order.id) {
            <div class="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
               <!-- Header -->
               <div class="bg-gray-50 px-6 py-3 border-b border-gray-100 flex justify-between items-center">
                  <span class="font-bold text-gray-700 text-sm">Đơn hàng <span class="font-mono">#{{ order.code }}</span></span>
                  <span class="text-accent font-bold text-sm uppercase">{{ getProductStatusText(order.status) }}</span>
               </div>
               
               <div class="p-6 grid grid-cols-1 md:grid-cols-3 gap-8">
                  <!-- Product Info -->
                  <div class="md:col-span-1 border-r border-gray-50 pr-4">
                     @for (item of order.items; track $index) {
                        <div class="flex gap-3 mb-3">