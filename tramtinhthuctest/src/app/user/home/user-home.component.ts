import { Component, inject, ChangeDetectionStrategy } from '@angular/core';
import { RouterLink } from '@angular/router';
import { DataService } from '../../../services/data.service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-user-home',
  standalone: true,
  imports: [RouterLink, CommonModule],
  template: `
    <div class="space-y-0">
      
      <!-- HERO SECTION: FEATURED ARTICLES (ADMIN UPLOADED) -->
      <div class="bg-white pb-8">
        <div class="px-6 py-6 flex justify-between items-center border-b border-gray-50 mb-6">
           <h2 class="text-2xl font-bold text-primary flex items-center gap-2">
             <svg class="w-6 h-6 text-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 20H5a2 2 0 01-2-2V6a2 2 0 012-2h10a2 2 0 012 2v1m2 13a2 2 0 01-2-2V7m2 13a2 2 0 002-2V9a2 2 0 00-2-2h-2m-4-3H9M7 16h6M7 8h6v4H7V8z"></path></svg>
             Góc Tỉnh Thức
           </h2>
           <span class="text-xs font-medium text-gray-500 bg-gray-100 px-3 py-1 rounded-full">Bài viết mới nhất từ Admin</span>
        </div>

        <!-- Blog Slider -->
        <div class="flex overflow-x-auto gap-6 px-6 pb-4 snap-x snap-mandatory scrollbar-hide">
          @for (blog of blogs(); track blog.id) {
            <div class="min-w-[350px] md:min-w-[450px] snap-center relative rounded-2xl overflow-hidden group shadow-md hover:shadow-xl transition-all cursor-pointer">
              <img [src]="blog.image" class="w-full h-64 object-cover transition-transform duration-700 group-hover:scale-110">
              <div class="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"></div>
              <div class="absolute bottom-0 left-0 p-6 text-white w-full">
                <div class="flex gap-2 mb-2">
                  @for (tag of blog.tags; track tag) {
                    <span class="text-[10px] font-bold uppercase bg-accent/90 px-2 py-1 rounded shadow-sm">{{ tag }}</span>
                  }
                </div>
                <h3 class="text-xl font-bold leading-tight mb-2 group-hover:text-accent transition-colors">{{ blog.title }}</h3>
                <p class="text-sm text-gray-300 line-clamp-2 mb-3">{{ blog.excerpt }}</p>
                <div class="flex items-center gap-2 text-xs text-gray-400">
                  <span>{{ blog.author }}</span>
                  <span>•</span>
                  <span>{{ blog.date }}</span>
                </div>
              </div>
            </div>
          }
        </div>
      </div>

      <div class="p-6 md:p-8 space-y-8 bg-[#F8FAFC]">
        <!-- Welcome & Quick Stats -->
        <div class="bg-gradient-to-r from-primary to-[#1B5F8C] rounded-2xl p-8 text-white shadow-xl flex flex-col md:flex-row items-center justify-between gap-6 relative overflow-hidden">
          <div class="relative z-10">
            <h2 class="text-3xl font-bold mb-2">Xin chào, {{ user()?.name }}!</h2>
            <p class="text-blue-100 max-w-lg">Hôm nay là một ngày tuyệt vời để tìm lại sự cân bằng.</p>
          </div>
          <div class="flex gap-3 relative z-10">
             <div class="text-center bg-white/10 backdrop-blur-sm rounded-xl p-4 min-w-[100px] border border-white/10">
                <div class="text-2xl font-bold">{{ activeOrders() }}</div>
                <div class="text-[10px] uppercase tracking-wider opacity-80">Đơn hàng</div>
             </div>
             <div class="text-center bg-white/10 backdrop-blur-sm rounded-xl p-4 min-w-[100px] border border-white/10">
                <div class="text-2xl font-bold">{{ activeBookings() }}</div>
                <div class="text-[10px] uppercase tracking-wider opacity-80">Lịch hẹn</div>
             </div>
          </div>
          <!-- Decor -->
          <div class="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full blur-3xl -mr-16 -mt-16"></div>
        </div>
        
        <!-- Services Grid -->
         <div>
          <h3 class="text-xl font-bold text-gray-800 mb-4 flex items-center gap-2">
             Dịch Vụ Nổi Bật
          </h3>
          <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
             <a routerLink="/user/services" class="group bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-md transition-all">
               <div class="h-40 bg-gray-200 relative overflow-hidden">
                 <img src="https://picsum.photos/400/300?random=10" class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500">
                 <div class="absolute bottom-2 right-2 bg-white/90 backdrop-blur px-2 py-1 rounded text-xs font-bold shadow-sm">60 phút</div>
               </div>
               <div class="p-4">
                 <h4 class="font-bold text-gray-800 group-hover:text-primary transition-colors">Gói Chữa Lành</h4>
                 <p class="text-sm text-gray-500 mt-1 line-clamp-1">Tư vấn 1:1 cùng chuyên gia</p>
               </div>
             </a>
             <a routerLink="/user/services" class="group bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-md transition-all">
               <div class="h-40 bg-gray-200 relative overflow-hidden">
                 <img src="https://picsum.photos/400/300?random=12" class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500">
                 <div class="absolute bottom-2 right-2 bg-white/90 backdrop-blur px-2 py-1 rounded text-xs font-bold shadow-sm">30 phút</div>
               </div>
               <div class="p-4">
                 <h4 class="font-bold text-gray-800 group-hover:text-primary transition-colors">Tarot Tổng Quan</h4>
                 <p class="text-sm text-gray-500 mt-1 line-clamp-1">Dự báo năng lượng tháng tới</p>
               </div>
             </a>
          </div>
        </div>

      </div>

      <!-- BRANDED FOOTER -->
      <footer class="bg-white border-t border-gray-200 pt-10 pb-6 mt-12">
         <div class="container mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
            <div class="col-span-1 md:col-span-2">
               <div class="flex items-center gap-2 mb-4">
                 <div class="w-8 h-8 bg-primary rounded-lg flex items-center justify-center text-white font-bold">T</div>
                 <span class="font-bold text-xl text-primary">Trạm Tỉnh Thức</span>
               </div>
               <p class="text-gray-500 text-sm leading-relaxed max-w-sm">
                 Nền tảng kết nối và chữa lành tâm hồn hàng đầu. Chúng tôi cung cấp các dịch vụ tư vấn chuyên sâu và sản phẩm hỗ trợ tinh thần.
               </p>
            </div>
            <div>
               <h4 class="font-bold text-gray-800 mb-4 text-sm uppercase">Dịch Vụ</h4>
               <ul class="space-y-2 text-sm text-gray-600">
                  <li><a href="#" class="hover:text-primary">Đặt lịch tư vấn</a></li>
                  <li><a href="#" class="hover:text-primary">Cửa hàng vật phẩm</a></li>
                  <li><a href="#" class="hover:text-primary">Khóa học thiền</a></li>
               </ul>
            </div>
            <div>
               <h4 class="font-bold text-gray-800 mb-4 text-sm uppercase">Liên Hệ</h4>
               <ul class="space-y-2 text-sm text-gray-600">
                  <li>Hotline: 1900 xxxx</li>
                  <li>Email: support@tramtinhthuc.vn</li>
                  <li>Địa chỉ: Quận 1, TP.HCM</li>
               </ul>
            </div>
         </div>
         <div class="border-t border-gray-100 pt-6 text-center text-xs text-gray-400">
            &copy; 2024 Trạm Tỉnh Thức. All rights reserved.
         </div>
      </footer>

    </div>
  `,
  styles: [`
    .scrollbar-hide::-webkit-scrollbar { display: none; }
    .scrollbar-hide { -ms-overflow-style: none; scrollbar-width: none; }
  `],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class UserHomeComponent {
  dataService = inject(DataService);
  user = this.dataService.currentUser;
  blogs = this.dataService.blogs;

  activeOrders() {
    return this.dataService.orders().filter(o => o.type === 'PRODUCT' && o.status !== 'COMPLETED' && o.status !== 'CANCELLED').length;
  }
  
  activeBookings() {
    return this.dataService.orders().filter(o => o.type === 'SERVICE' && o.status !== 'COMPLETED' && o.status !== 'CANCELLED').length;
  }
}