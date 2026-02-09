import { Component, inject, signal, ChangeDetectionStrategy } from '@angular/core';
import { DataService, Product } from '../../../services/data.service';
import { CurrencyPipe, CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'app-user-shop',
  standalone: true,
  imports: [CurrencyPipe, FormsModule, CommonModule],
  template: `
    <div class="space-y-6 pb-20">
      <div class="flex justify-between items-center">
        <div>
          <h2 class="text-2xl font-bold text-gray-800">Cửa Hàng Vật Phẩm</h2>
          <p class="text-gray-500">Năng lượng tích cực cho không gian sống</p>
        </div>
      </div>

      <!-- PRODUCT GRID -->
      <div class="grid grid-cols-2 md:grid-cols-4 gap-6">
        @for (product of products(); track product.id) {
          <div class="bg-white rounded-xl shadow-sm border border-gray-100 p-4 hover:shadow-lg transition-all group relative flex flex-col">
            <div class="relative h-48 mb-4 rounded-lg overflow-hidden bg-gray-100 cursor-pointer" (click)="openCheckout(product)">
              <img [src]="product.image" class="w-full h-full object-cover mix-blend-multiply group-hover:scale-105 transition-transform duration-500">
              @if (product.stock > 0 && product.stock < 5) {
                <span class="absolute top-2 left-2 bg-red-500 text-white text-[10px] font-bold px-2 py-1 rounded shadow-sm">Kho: {{product.stock}}</span>
              }
              @if (product.salePrice) {
                 <span class="absolute top-2 right-2 bg-accent text-white text-[10px] font-bold px-2 py-1 rounded shadow-sm">-{{ ((product.price - product.salePrice) / product.price * 100) | number:'1.0-0' }}%</span>
              }
            </div>

            <h3 class="font-bold text-gray-800 truncate mb-1 cursor-pointer hover:text-primary" (click)="openCheckout(product)">{{ product.name }}</h3>
            
            <div class="mt-auto">
              <div class="flex items-end justify-between mb-3">
                 @if (product.salePrice) {
                   <div>
                     <div class="text-xs text-gray-400 line-through">{{ product.price | currency:'VND':'symbol':'1.0-0' }}</div>
                     <div class="text-accent font-bold text-lg">{{ product.salePrice | currency:'VND':'symbol':'1.0-0' }}</div>
                   </div>
                 } @else {
                   <div class="text-accent font-bold text-lg">{{ product.price | currency:'VND':'symbol':'1.0-0' }}</div>
                 }
              </div>
              <button 
                (click)="openCheckout(product)" 
                [disabled]="product.stock <= 0"
                class="w-full bg-primary text-white font-bold py-2 rounded-lg hover:bg-opacity-90 transition-all disabled:opacity-50 flex items-center justify-center gap-2">
                Mua Ngay
              </button>
            </div>
          </div>
        }
      </div>

      <!-- CHECKOUT MODAL -->
      @if (step() > 0) {
        <div class="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4 animate-[fadeIn_0.2s_ease-out]">
          <div class="bg-white rounded-2xl shadow-2xl w-full max-w-3xl overflow-hidden flex flex-col max-h-[90vh] animate-[scaleIn_0.3s_ease-out]">
            
            <div class="bg-gray-50 px-6 py-4 border-b border-gray-100 flex justify-between items-center">
              <h3 class="font-bold text-lg text-primary uppercase">Thanh Toán Đơn Hàng (100% Trả Trước)</h3>
              <button (click)="closeCheckout()" class="text-gray-400 hover:text-gray-600 bg-gray-200 rounded-full p-1">
                <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path></svg>
              </button>
            </div>

            <div class="flex-1 overflow-y-auto p-6 grid grid-cols-1 md:grid-cols-2 gap-8">
              
              <!-- LEFT: DELIVERY INFO -->
              <div class="space-y-4">
                 <h4 class="font-bold text-gray-800 border-b pb-2">1. Thông Tin Nhận Hàng</h4>
                 
                 <div>
                   <label class="block text-xs font-bold text-gray-600 mb-1">Người nhận</label>
                   <input type="text" [(ngModel)]="receiverName" class="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm">
                 </div>
                 
                 <div>
                   <label class="block text-xs font-bold text-gray-600 mb-1">Số điện thoại <span class="text-red-500">*</span></label>
                   <div class="flex gap-2">
                     <input type="text" [(ngModel)]="receiverPhone" placeholder="09xxxx..." class="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm">
                     <button (click)="checkReputation()" class="bg-blue-50 text-blue-600 px-3 py-1 rounded-lg text-xs font-bold whitespace-nowrap hover:bg-blue-100 border border-blue-200">
                        Kiểm tra uy tín
                     </button>
                   </div>
                   @if (reputationCheck() !== null) {
                      <div class="mt-1 text-xs font-bold flex items-center gap-1" [class.text-green-600]="reputationCheck()! > 90" [class.text-yellow-600]="reputationCheck()! <= 90">
                         @if (reputationCheck()! > 90) {
                           <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
                           Tỷ lệ nhận hàng: {{ reputationCheck() }}% (Uy tín cao)
                         } @else {
                           Tỷ lệ nhận hàng trung bình: {{ reputationCheck() }}%
                         }
                      </div>
                   }
                 </div>

                 <div>
                   <label class="block text-xs font-bold text-gray-600 mb-1">Địa chỉ chi tiết (Nhập tay)</label>
                   <textarea [(ngModel)]="addressDetail" rows="3" placeholder="Ví dụ: 123 Đường ABC, Phường X, Quận Y, TP.HCM" class="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-primary outline-none"></textarea>
                 </div>
              </div>

              <!-- RIGHT: PAYMENT & REVIEW -->
              <div class="bg-gray-50 p-4 rounded-xl border border-gray-200 flex flex-col">
                 <h4 class="font-bold text-gray-800 border-b border-gray-200 pb-2 mb-4">2. Thanh Toán</h4>
                 
                 <!-- Payment Methods -->
                 <div class="space-y-2 mb-4">
                    <label class="flex items-center gap-2 p-2 border rounded-lg cursor-pointer bg-white" [class.border-primary]="paymentMethod === 'SEAPAY'">
                       <input type="radio" name="pay" [(ngModel)]="paymentMethod" value="SEAPAY" class="text-primary">
                       <span class="text-sm font-bold text-gray-700">Chuyển khoản SeaPay</span>
                    </label>
                    <label class="flex items-center gap-2 p-2 border rounded-lg cursor-pointer bg-white" [class.border-primary]="paymentMethod === 'QR'">
                       <input type="radio" name="pay" [(ngModel)]="paymentMethod" value="QR" class="text-primary">
                       <span class="text-sm font-bold text-gray-700">Quét mã QR Code</span>
                    </label>
                    <label class="flex items-center gap-2 p-2 border rounded-lg cursor-pointer bg-white" [class.border-primary]="paymentMethod === 'MMO'">
                       <input type="radio" name="pay" [(ngModel)]="paymentMethod" value="MMO" class="text-primary">
                       <span class="text-sm font-bold text-gray-700">Thanh toán MMO</span>
                    </label>
                 </div>

                 <!-- QR / CONTENT PLACEHOLDER -->
                 <div class="bg-white p-3 rounded-lg border border-dashed border-gray-300 text-center mb-4">
                    <div class="w-32 h-32 mx-auto bg-gray-100 flex items-center justify-center mb-2 rounded cursor-pointer hover:bg-gray-200 transition-colors" title="QR Code từ Admin">
                       <span class="text-[10px] text-gray-400 font-bold">[QR CODE ADMIN]</span>
                    </div>
                    <div class="text-xs text-gray-500 mb-1">Nội dung CK (Auto):</div>
                    <div class="font-mono font-bold text-primary bg-blue-50 p-1 rounded border border-blue-100">{{ paymentContent }}</div>
                 </div>

                 <div class="mt-auto pt-3 border-t border-gray-200">
                    <div class="flex justify-between font-bold text-lg text-primary mb-3">
                      <span>Tổng thanh toán:</span>
                      <span>{{ ((selectedProduct()?.salePrice || selectedProduct()?.price)! + 30000) | currency:'VND':'symbol':'1.0-0' }}</span>
                    </div>

                    <button (click)="confirmOrder()" [disabled]="!addressDetail || !receiverPhone" class="w-full bg-primary text-white font-bold py-3 rounded-xl shadow-lg hover:bg-opacity-90 disabled:bg-gray-300 transition-all">
                      Xác Nhận Đã Thanh Toán
                    </button>
                    <p class="text-[10px] text-center text-gray-400 mt-2">Đơn hàng sẽ được chuyển sang trạng thái "Chờ duyệt" cho đến khi hệ thống xác nhận tiền về.</p>
                 </div>
              </div>
            </div>
          </div>
        </div>
      }
    </div>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class UserShopComponent {
  dataService = inject(DataService);
  router = inject(Router);
  products = this.dataService.products;
  currentUser = this.dataService.currentUser;

  step = signal(0);
  selectedProduct = signal<Product | null>(null);
  
  receiverName = '';
  receiverPhone = '';
  addressDetail = '';
  paymentMethod = 'SEAPAY';
  reputationCheck = signal<number | null>(null);
  paymentContent = '';

  openCheckout(product: Product) {
    this.selectedProduct.set(product);
    this.receiverName = this.currentUser()?.name || '';
    
    // Generate Auto Content
    const userId = this.currentUser()?.username || 'GUEST';
    const timestamp = Date.now().toString().slice(-4);
    this.paymentContent = `TTO_DH_${userId.toUpperCase()}_${timestamp}`;
    
    this.step.set(1);
  }

  checkReputation() {
    if (this.receiverPhone.length < 9) {
      alert('Vui lòng nhập số điện thoại hợp lệ');
      return;
    }
    // Simulated Logic
    const rate = this.receiverPhone.startsWith('09') ? 99 : 85;
    this.reputationCheck.set(rate);
  }

  closeCheckout() {
    this.step.set(0);
    this.selectedProduct.set(null);
    this.reputationCheck.set(null);
  }

  confirmOrder() {
    if (this.selectedProduct()) {
      const p = this.selectedProduct()!;
      this.dataService.createOrder({
        type: 'PRODUCT',
        customerName: this.receiverName,
        recipientPhone: this.receiverPhone,
        total: (p.salePrice || p.price) + 30000,
        items: [{ name: p.name, quantity: 1, price: p.salePrice || p.price }],
        shippingAddress: this.addressDetail,
        paymentMethod: this.paymentMethod as any,
        paymentContent: this.paymentContent,
        deliveryRate: this.reputationCheck() || undefined
      });
      alert('Đơn hàng đã được tạo và đang chờ xác nhận thanh toán từ ngân hàng!');
      this.closeCheckout();
      this.router.navigate(['/user/orders']);
    }
  }
}