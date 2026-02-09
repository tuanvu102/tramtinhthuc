import { Component, inject, ChangeDetectionStrategy, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DataService, Product } from '../../services/data.service';
import { MainLayoutComponent } from '../layout/main-layout.component';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule],
  template: `
    <!-- SECTION 1: HERO BANNER -->
    <section class="relative h-[500px] flex items-center justify-center bg-gradient-to-r from-[#0F4C75] to-[#1B5F8C] overflow-hidden">
      <!-- Decor Background -->
      <div class="absolute inset-0 opacity-20 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')]"></div>
      <div class="absolute -bottom-20 -left-20 w-96 h-96 bg-accent rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse"></div>
      <div class="absolute -top-20 -right-20 w-96 h-96 bg-white rounded-full mix-blend-overlay filter blur-3xl opacity-10"></div>

      <div class="container mx-auto px-4 relative z-10 text-center">
        <span class="inline-block py-1 px-3 rounded-full bg-white/10 text-white text-xs font-semibold tracking-wider mb-4 border border-white/20 backdrop-blur-md">CHỮA LÀNH TÂM HỒN</span>
        <h1 class="text-4xl md:text-6xl font-bold text-white mb-6 leading-tight">
          Tìm Lại Sự <span class="text-accent">Cân Bằng</span> <br/> Trong Cuộc Sống
        </h1>
        <p class="text-gray-200 text-lg md:text-xl max-w-2xl mx-auto mb-8 font-light">
          Khám phá các sản phẩm và liệu pháp giúp bạn thư giãn, tỉnh thức và tìm về với chính mình.
        </p>
        <div class="flex gap-4 justify-center">
          <button class="bg-accent hover:bg-[#ff6b52] text-white px-8 py-3 rounded-full font-bold shadow-lg shadow-orange-500/30 transition-all transform hover:-translate-y-1">
            Mua Sắm Ngay
          </button>
          <button class="bg-white/10 hover:bg-white/20 text-white border border-white/30 px-8 py-3 rounded-full font-bold backdrop-blur-md transition-all">
            Tìm Hiểu Thêm
          </button>
        </div>
      </div>
    </section>

    <!-- SECTION 2: RECENT TRANSACTIONS (TICKER) -->
    <section class="bg-white border-b border-gray-100 py-3 overflow-hidden relative">
      <div class="absolute left-0 top-0 bottom-0 w-20 bg-gradient-to-r from-white to-transparent z-10"></div>
      <div class="absolute right-0 top-0 bottom-0 w-20 bg-gradient-to-l from-white to-transparent z-10"></div>
      
      <div class="flex items-center gap-2 whitespace-nowrap animate-marquee">
        <div class="flex gap-8 items-center">
          @for (tx of recentTransactions(); track $index) {
            <div class="flex items-center gap-2 text-sm text-gray-600 bg-gray-50 px-3 py-1 rounded-full border border-gray-100 shadow-sm">
              <span class="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
              <span class="font-bold text-primary">{{ tx.customerName }}</span>
              <span>{{ tx.action }}</span>
              <span class="text-gray-400 text-xs">({{ tx.time }})</span>
            </div>
          }
           <!-- Duplicate for seamless loop -->
           @for (tx of recentTransactions(); track $index) {
            <div class="flex items-center gap-2 text-sm text-gray-600 bg-gray-50 px-3 py-1 rounded-full border border-gray-100 shadow-sm">
              <span class="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
              <span class="font-bold text-primary">{{ tx.customerName }}</span>
              <span>{{ tx.action }}</span>
              <span class="text-gray-400 text-xs">({{ tx.time }})</span>
            </div>
          }
        </div>
      </div>
    </section>

    <div class="container mx-auto px-4 py-16 space-y-20">
      
      <!-- SECTION 3: STORY/BLOG CAROUSEL (D) -->
      <section id="blogs">
        <div class="flex justify-between items-end mb-8">
          <div>
            <h2 class="text-3xl font-bold text-primary relative inline-block">
              Góc Tỉnh Thức
              <span class="absolute -bottom-2 left-0 w-1/2 h-1 bg-accent rounded-full"></span>
            </h2>
            <p class="text-gray-500 mt-2">Những bài viết chia sẻ về hành trình chữa lành</p>
          </div>
          <button class="text-primary font-semibold hover:text-accent transition-colors flex items-center gap-1">
            Xem tất cả <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 8l4 4m0 0l-4 4m4-4H3"></path></svg>
          </button>
        </div>

        <div class="flex overflow-x-auto pb-6 gap-6 snap-x snap-mandatory scrollbar-hide -mx-4 px-4 md:mx-0 md:px-0">
          @for (blog of blogs(); track blog.id) {
            <div class="min-w-[85vw] md:min-w-[350px] snap-center bg-white rounded-2xl shadow-md border border-gray-100 overflow-hidden group hover:shadow-xl transition-all duration-300">
              <div class="h-48 overflow-hidden relative">
                <img [src]="blog.image" class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500">
                <div class="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors"></div>
                <span class="absolute top-4 left-4 bg-white/90 backdrop-blur text-primary text-xs font-bold px-3 py-1 rounded-full shadow-sm">
                  {{ blog.date }}
                </span>
              </div>
              <div class="p-5">
                <h3 class="text-lg font-bold text-gray-800 mb-2 line-clamp-2 group-hover:text-primary transition-colors">{{ blog.title }}</h3>
                <div class="flex items-center gap-2 text-sm text-gray-500">
                  <div class="w-6 h-6 rounded-full bg-gray-200 flex items-center justify-center text-xs font-bold text-gray-600">
                    {{ blog.author.charAt(0) }}
                  </div>
                  <span>{{ blog.author }}</span>
                </div>
              </div>
            </div>
          }
        </div>
      </section>

      <!-- SECTION 4: BEST SELLERS (PRODUCTS) -->
      <section id="products">
        <div class="text-center mb-12">
          <h2 class="text-3xl font-bold text-primary">Sản Phẩm Được Yêu Thích</h2>
          <p class="text-gray-500 mt-2">Những lựa chọn tốt nhất cho hành trình của bạn</p>
        </div>

        <div class="grid grid-cols-2 md:grid-cols-4 gap-6">
          @for (product of products(); track product.id) {
            <div class="bg-white rounded-2xl p-4 shadow-sm border border-gray-100 hover:shadow-lg transition-all duration-300 group relative">
              <!-- Sale Badge -->
              @if (product.stock < 5 && product.stock > 0) {
                <span class="absolute top-4 left-4 z-10 bg-red-500 text-white text-[10px] font-bold px-2 py-1 rounded">SẮP HẾT</span>
              }
              
              <div class="relative h-48 mb-4 rounded-xl overflow-hidden bg-gray-100">
                 <img [src]="product.image" class="w-full h-full object-cover mix-blend-multiply group-hover:scale-105 transition-transform duration-500">
                 
                 <!-- Quick Action Overlay -->
                 <div class="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2">
                   <button class="bg-white text-primary p-2 rounded-full hover:bg-accent hover:text-white transition-colors" title="Xem chi tiết">
                     <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"></path><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"></path></svg>
                   </button>
                   <button class="bg-white text-primary p-2 rounded-full hover:bg-accent hover:text-white transition-colors" title="Yêu thích">
                     <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"></path></svg>
                   </button>
                 </div>
              </div>

              <h3 class="font-bold text-gray-800 mb-1 group-hover:text-primary transition-colors truncate">{{ product.name }}</h3>
              
              <div class="flex items-center justify-between mt-2">
                <span class="text-accent font-bold">{{ product.price | currency:'VND':'symbol':'1.0-0' }}</span>
                <span class="text-xs text-gray-400">{{ product.stock > 0 ? 'Còn hàng' : 'Hết hàng' }}</span>
              </div>

              <button 
                (click)="handleBuy(product)"
                class="w-full mt-4 bg-primary/5 hover:bg-primary hover:text-white text-primary font-medium py-2 rounded-lg transition-all text-sm border border-primary/10">
                {{ product.stock > 0 ? 'Mua Ngay' : 'Liên Hệ' }}
              </button>
            </div>
          }
        </div>
      </section>

      <!-- SECTION 5: FEEDBACKS -->
      <section class="bg-blue-50/50 rounded-3xl p-8 md:p-12">
        <h2 class="text-3xl font-bold text-center text-primary mb-10">Khách Hàng Nói Gì?</h2>
        
        <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
          @for (fb of feedbacks(); track fb.id) {
             <div class="bg-white p-6 rounded-xl shadow-sm border border-gray-100 relative">
               <div class="absolute -top-4 left-6 text-4xl text-gray-200 font-serif">"</div>
               <p class="text-gray-600 mb-6 italic pt-2">{{ fb.content }}</p>
               <div class="flex items-center gap-3 border-t border-gray-100 pt-4">
                 <img [src]="fb.avatar" class="w-10 h-10 rounded-full object-cover">
                 <div>
                   <div class="font-bold text-sm text-gray-900">{{ fb.customerName }}</div>
                   <div class="flex text-yellow-400 text-xs">
                     ★★★★★
                   </div>
                 </div>
               </div>
             </div>
          }
        </div>
      </section>

    </div>
  `,
  styles: [`
    @keyframes marquee {
      0% { transform: translateX(0); }
      100% { transform: translateX(-50%); }
    }
    .animate-marquee {
      animation: marquee 30s linear infinite;
    }
    .scrollbar-hide::-webkit-scrollbar {
        display: none;
    }
    .scrollbar-hide {
        -ms-overflow-style: none;
        scrollbar-width: none;
    }
  `],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class HomeComponent {
  private dataService = inject(DataService);
  // Need to inject layout to trigger modal
  private mainLayout = inject(MainLayoutComponent);

  products = this.dataService.products;
  recentTransactions = this.dataService.recentTransactions;
  blogs = this.dataService.blogs;
  feedbacks = this.dataService.feedbacks;
  user = this.dataService.currentUser;

  handleBuy(product: Product) {
    if (product.stock <= 0) {
      alert('Sản phẩm tạm hết hàng. Vui lòng liên hệ sau!');
      return;
    }

    if (!this.user()) {
      // Trigger Login Modal if not logged in
      this.mainLayout.showLoginModal();
    } else {
      // Logic for logged in user (e.g., add to cart)
      alert(`Đã thêm "${product.name}" vào giỏ hàng của bạn!`);
    }
  }
}