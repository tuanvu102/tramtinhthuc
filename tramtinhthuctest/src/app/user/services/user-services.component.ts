import { Component, inject, signal, computed, ChangeDetectionStrategy } from '@angular/core';
import { DataService, ServiceItem } from '../../../services/data.service';
import { CurrencyPipe, CommonModule, DatePipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'app-user-services',
  standalone: true,
  imports: [CurrencyPipe, FormsModule, CommonModule, DatePipe],
  template: `
    <div class="space-y-6 pb-20">
      <div class="flex justify-between items-center">
        <div>
          <h2 class="text-2xl font-bold text-gray-800">Dịch Vụ Chữa Lành</h2>
          <p class="text-gray-500">Kết nối với chuyên gia để tìm lại sự cân bằng</p>
        </div>
      </div>

      <!-- GRID DỊCH VỤ -->
      <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
        @for (service of services(); track service.id) {
          <div class="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-xl transition-all group flex flex-col h-full">
            <div class="h-48 overflow-hidden relative cursor-pointer" (click)="openDetails(service)">
              <img [src]="service.image" class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500">
              <div class="absolute inset-0 bg-black/10 group-hover:bg-black/0 transition-colors"></div>
              <div class="absolute bottom-2 right-2 bg-white/90 backdrop-blur px-2 py-1 rounded text-xs font-bold shadow-sm">
                {{ service.duration }} phút
              </div>
            </div>
            <div class="p-6 flex-1 flex flex-col">
              <h3 class="text-xl font-bold text-primary mb-2 group-hover:text-accent transition-colors cursor-pointer" (click)="openDetails(service)">{{ service.name }}</h3>
              <p class="text-gray-500 text-sm mb-4 line-clamp-2">{{ service.description }}</p>
              
              <div class="mt-auto pt-4 border-t border-gray-50">
                <div class="flex items-center justify-between mb-3">
                   <div>
                      <div class="text-xs text-gray-400">Chuyên gia</div>
                      <div class="font-bold text-gray-800 text-sm">{{ service.specialistName }}</div>
                   </div>
                   <div class="text-accent font-bold text-lg">{{ service.price | currency:'VND':'symbol':'1.0-0' }}</div>
                </div>
                
                <button (click)="openBooking(service)" class="w-full bg-primary hover:bg-accent text-white font-bold py-2.5 rounded-xl shadow-lg transition-all flex items-center justify-center gap-2">
                  <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"></path></svg>
                  Đặt Lịch Ngay
                </button>
              </div>
            </div>
          </div>
        }
      </div>

      <!-- MODAL SYSTEM -->
      @if (step() > 0) {
        <div class="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4 animate-[fadeIn_0.2s_ease-out]">
          <div class="bg-white rounded-2xl shadow-2xl w-full max-w-lg overflow-hidden flex flex-col max-h-[90vh] animate-[scaleIn_0.3s_ease-out]">
            
            <!-- HEADER -->
            <div class="bg-gray-50 px-6 py-4 border-b border-gray-100 flex justify-between items-center">
              <h3 class="font-bold text-lg text-primary uppercase">
                @if (step() === 1) { Chi Tiết Dịch Vụ }
                @else if (step() === 2) { Chọn Thời Gian & Kênh }
                @else if (step() === 3) { Thanh Toán }
              </h3>
              <button (click)="closeModal()" class="text-gray-400 hover:text-gray-600 bg-gray-200 rounded-full p-1">
                <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path></svg>
              </button>
            </div>

            <!-- CONTENT BODY -->
            <div class="overflow-y-auto p-0">
              
              <!-- STEP 1: DETAILS -->
              @if (step() === 1) {
                <div class="p-6 space-y-4">
                  <img [src]="selectedService()?.image" class="w-full h-48 object-cover rounded-xl shadow-sm">
                  <div>
                    <h2 class="text-2xl font-bold text-primary">{{ selectedService()?.name }}</h2>
                    <p class="text-accent font-bold text-xl mt-1">{{ selectedService()?.price | currency:'VND':'symbol':'1.0-0' }} / {{ selectedService()?.duration }} phút</p>
                  </div>
                  <div class="bg-blue-50 p-4 rounded-xl">
                    <span class="text-xs text-blue-500 font-bold uppercase">Chuyên viên phụ trách</span>
                    <p class="text-gray-800 font-bold text-lg">{{ selectedService()?.specialistName }}</p>
                  </div>
                  <p class="text-gray-600 leading-relaxed">{{ selectedService()?.description }}</p>
                </div>
                <div class="p-6 border-t border-gray-100">
                  <button (click)="goToBooking()" class="w-full bg-primary text-white font-bold py-3 rounded-xl shadow-lg hover:bg-[#0a3554] transition-all">
                    Tiếp tục Đặt Lịch
                  </button>
                </div>
              }

              <!-- STEP 2: BOOKING (Slots & Platform) -->
              @if (step() === 2) {
                <div class="p-6 space-y-6">
                  <!-- Date -->
                  <div>
                    <label class="block text-sm font-bold text-gray-700 mb-2">Ngày đặt lịch</label>
                    <input type="date" [(ngModel)]="selectedDate" class="w-full border border-gray-300 rounded-xl px-4 py-3 bg-gray-50 focus:ring-2 focus:ring-primary outline-none font-bold text-gray-700">
                  </div>

                  <!-- Slot Selection -->
                  <div>
                    <label class="block text-sm font-bold text-gray-700 mb-2">Chọn Ca Xem</label>
                    <div class="space-y-3">
                      <!-- Morning -->
                      <div>
                        <span class="text-xs font-bold text-gray-400 uppercase">Buổi Sáng</span>
                        <div class="flex flex-wrap gap-2 mt-1">
                          @for (time of morningSlots; track time) {
                            <button (click)="selectSlot(time)" 
                                    [class]="selectedSlot === time ? 'bg-primary text-white border-primary shadow-md' : 'bg-white border-gray-200 text-gray-600 hover:border-primary hover:text-primary'"
                                    class="px-3 py-2 rounded-lg border text-sm font-bold transition-all">{{ time }}</button>
                          }
                        </div>
                      </div>
                      <!-- Afternoon -->
                      <div>
                        <span class="text-xs font-bold text-gray-400 uppercase">Buổi Chiều</span>
                        <div class="flex flex-wrap gap-2 mt-1">
                           @for (time of afternoonSlots; track time) {
                            <button (click)="selectSlot(time)" 
                                    [class]="selectedSlot === time ? 'bg-primary text-white border-primary shadow-md' : 'bg-white border-gray-200 text-gray-600 hover:border-primary hover:text-primary'"
                                    class="px-3 py-2 rounded-lg border text-sm font-bold transition-all">{{ time }}</button>
                          }
                        </div>
                      </div>
                       <!-- Evening -->
                      <div>
                        <span class="text-xs font-bold text-gray-400 uppercase">Buổi Tối</span>
                        <div class="flex flex-wrap gap-2 mt-1">
                           @for (time of eveningSlots; track time) {
                            <button (click)="selectSlot(time)" 
                                    [class]="selectedSlot === time ? 'bg-primary text-white border-primary shadow-md' : 'bg-white border-gray-200 text-gray-600 hover:border-primary hover:text-primary'"
                                    class="px-3 py-2 rounded-lg border text-sm font-bold transition-all">{{ time }}</button>
                          }
                        </div>
                      </div>
                    </div>
                  </div>

                  <!-- Platform Selection -->
                  <div class="bg-gray-50 p-4 rounded-xl border border-gray-200 space-y-4">
                     <div>
                       <label class="block text-sm font-bold text-gray-700 mb-1">Bạn muốn gọi qua nền tảng nào?</label>
                       <select [(ngModel)]="contactPlatform" class="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-primary outline-none">
                          <option value="ZALO">Zalo</option>
                          <option value="FACEBOOK">Facebook Messenger</option>
                          <option value="INSTAGRAM">Instagram</option>
                       </select>
                     </div>
                     <div>
                       <label class="block text-sm font-bold text-gray-700 mb-1">
                          @if (contactPlatform === 'ZALO') { Số điện thoại Zalo của bạn }
                          @if (contactPlatform === 'FACEBOOK') { Link Facebook của bạn }
                          @if (contactPlatform === 'INSTAGRAM') { Tên tài khoản Instagram của bạn }
                       </label>
                       <input type="text" [(ngModel)]="contactHandle" 
                          [placeholder]="contactPlatform === 'ZALO' ? 'Ví dụ: 0909...' : 'Nhập thông tin...'"
                          class="w-full border border-gray-300 rounded-lg px-4 py-2.5 focus:ring-2 focus:ring-primary bg-white">
                        <p class="text-[10px] text-gray-500 mt-1 italic">Khi đến giờ hẹn, nhấn nút "Vào Ca Xem" để kết nối.</p>
                     </div>
                  </div>
                </div>

                <div class="p-6 border-t border-gray-100 flex gap-3">
                  <button (click)="step.set(1)" class="px-4 py-3 bg-gray-100 text-gray-600 font-bold rounded-xl hover:bg-gray-200">Quay lại</button>
                  <button (click)="goToPayment()" [disabled]="!selectedSlot || !contactHandle" class="flex-1 bg-accent text-white font-bold py-3 rounded-xl shadow-lg hover:bg-[#ff6b52] disabled:bg-gray-300 transition-all">
                    Tiếp tục thanh toán
                  </button>
                </div>
              }

              <!-- STEP 3: PAYMENT (QR & Memo) -->
              @if (step() === 3) {
                <div class="p-6">
                  <div class="bg-gray-50 p-4 rounded-xl border border-gray-200 mb-6">
                     <div class="flex justify-between items-center mb-2">
                        <span class="text-sm text-gray-500">Tổng thanh toán:</span>
                        <span class="font-bold text-accent text-xl">{{ selectedService()?.price | currency:'VND':'symbol':'1.0-0' }}</span>
                     </div>
                     <div class="text-xs text-gray-400 border-t border-gray-200 pt-2">
                        Dịch vụ: {{ selectedService()?.name }} <br>
                        Thời gian: {{ selectedSlot }}, {{ selectedDate | date:'dd/MM/yyyy' }}
                     </div>
                  </div>

                  <!-- Payment Method Selection -->
                  <div class="mb-4">
                     <label class="block text-xs font-bold text-gray-600 mb-2">Hình thức thanh toán (Trả trước 100%)</label>
                     <div class="flex gap-2">
                        <button (click)="paymentMethod = 'SEAPAY'" [class]="paymentMethod === 'SEAPAY' ? 'bg-blue-100 border-primary text-primary' : 'bg-white border-gray-200'" class="flex-1 py-2 border rounded-lg text-sm font-bold">SeaPay</button>
                        <button (click)="paymentMethod = 'QR'" [class]="paymentMethod === 'QR' ? 'bg-blue-100 border-primary text-primary' : 'bg-white border-gray-200'" class="flex-1 py-2 border rounded-lg text-sm font-bold">QR Code</button>
                     </div>
                  </div>

                  <!-- QR PLACEHOLDER -->
                  <div class="text-center space-y-4">
                     <div class="relative inline-block group cursor-pointer" title="Click để chuyển sang ứng dụng thanh toán (mô phỏng)">
                        <!-- Placeholder for Admin QR -->
                        <div class="w-48 h-48 mx-auto bg-white border-2 border-dashed border-gray-300 rounded-xl flex flex-col items-center justify-center p-4 hover:border-primary transition-colors">
                           <svg class="w-12 h-12 text-gray-300 mb-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v1m6 11h2m-6 0h-2v4m0-11v3m0 0h.01M12 12h4.01M16 20h4M4 12h4m12 0h.01M5 8h2a1 1 0 001-1V5a1 1 0 00-1-1H5a1 1 0 00-1 1v2a1 1 0 001 1zm12 0h2a1 1 0 001-1V5a1 1 0 00-1-1h-2a1 1 0 00-1 1v2a1 1 0 001 1zM5 20h2a1 1 0 001-1v-2a1 1 0 00-1-1H5a1 1 0 00-1 1v2a1 1 0 001 1z"></path></svg>
                           <span class="text-xs text-gray-400 font-bold">[MÃ QR ADMIN]</span>
                           <span class="text-[10px] text-gray-400">Nhấn để quét/mở app</span>
                        </div>
                     </div>

                     <div class="bg-yellow-50 p-3 rounded-lg border border-yellow-100 text-left">
                        <p class="text-xs text-gray-500 mb-1">Nội dung chuyển khoản (Bắt buộc):</p>
                        <div class="flex items-center justify-between bg-white p-2 rounded border border-gray-200">
                           <span class="font-mono font-bold text-primary">{{ paymentContent }}</span>
                           <button class="text-xs text-blue-500 font-bold hover:underline">COPY</button>
                        </div>
                        <p class="text-[10px] text-red-500 mt-1">* Hệ thống tự động duyệt khi nội dung chính xác.</p>
                     </div>
                  </div>
                </div>

                <div class="p-6 border-t border-gray-100">
                  <button (click)="confirmPayment()" class="w-full bg-green-600 hover:bg-green-700 text-white font-bold py-3 rounded-xl shadow-lg transition-all flex items-center justify-center gap-2">
                    <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path></svg>
                    Xác Nhận Đã Chuyển Khoản
                  </button>
                </div>
              }
            </div>
          </div>
        </div>
      }
    </div>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class UserServicesComponent {
  dataService = inject(DataService);
  router = inject(Router);
  services = this.dataService.services;
  currentUser = this.dataService.currentUser;

  step = signal(0); 
  selectedService = signal<ServiceItem | null>(null);
  
  // Data
  selectedDate = new Date().toISOString().split('T')[0];
  selectedSlot = '';
  contactPlatform = 'ZALO';
  contactHandle = '';
  paymentMethod = 'SEAPAY';
  paymentContent = '';

  // Slots
  morningSlots = ['08:00', '09:00', '10:00', '11:00'];
  afternoonSlots = ['14:00', '15:00', '16:00', '17:00'];
  eveningSlots = ['19:00', '20:00', '21:00', '22:00'];

  openDetails(service: ServiceItem) {
    this.selectedService.set(service);
    this.step.set(1);
  }

  openBooking(service: ServiceItem) {
    this.selectedService.set(service);
    this.step.set(2);
  }

  goToBooking() {
    this.step.set(2);
  }

  selectSlot(slot: string) {
    this.selectedSlot = slot;
  }

  goToPayment() {
    const userId = this.currentUser()?.username || 'GUEST';
    const timestamp = Date.now().toString().slice(-4);
    this.paymentContent = `TTO_SV_${userId.toUpperCase()}_${timestamp}`;
    this.step.set(3);
  }

  closeModal() {
    this.step.set(0);
    this.selectedService.set(null);
    this.selectedSlot = '';
    this.contactHandle = '';
  }

  confirmPayment() {
    if (this.selectedService()) {
      this.dataService.createOrder({
        type: 'SERVICE',
        customerName: this.currentUser()?.name || 'Khách',
        total: this.selectedService()!.price,
        paymentMethod: this.paymentMethod as any,
        paymentContent: this.paymentContent,
        contactPlatform: this.contactPlatform as any,
        contactHandle: this.contactHandle,
        items: [{
          name: this.selectedService()!.name,
          specialist: this.selectedService()!.specialistName,
          timeSlot: `${this.selectedSlot}, ${this.selectedDate}`
        }]
      });
      alert('Đã gửi yêu cầu đặt lịch! Vui lòng chờ hệ thống xác nhận thanh toán.');
      this.closeModal();
      this.router.navigate(['/user/orders']);
    }
  }
}