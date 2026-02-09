import { Component, inject, ChangeDetectionStrategy } from '@angular/core';
import { RouterOutlet, RouterLink, RouterLinkActive, Router } from '@angular/router';
import { DataService } from '../../services/data.service';

@Component({
  selector: 'app-user-layout',
  standalone: true,
  imports: [RouterOutlet, RouterLink, RouterLinkActive],
  template: `
    <div class="flex h-screen bg-gray-50 font-sans overflow-hidden">
      
      <!-- MAIN CONTENT AREA (LEFT) -->
      <main class="flex-1 flex flex-col h-screen overflow-hidden relative w-full order-1">
        <!-- Mobile Header -->
        <header class="h-16 bg-white border-b border-gray-100 flex md:hidden items-center justify-between px-4 sticky top-0 z-30 shadow-sm flex-shrink-0">
          <div class="flex items-center gap-2">
            <div class="w-8 h-8 bg-primary rounded-lg flex items-center justify-center text-white font-bold">T</div>
            <span class="font-bold text-gray-800">Trạm Tỉnh Thức</span>
          </div>
          <button class="p-2 text-gray-600 hover:bg-gray-100 rounded-lg">
            <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16"></path></svg>
          </button>
        </header>

        <!-- Scrollable Content -->
        <div class="flex-1 overflow-y-auto bg-[#F8FAFC] p-0 md:p-0 scroll-smooth w-full">
           <router-outlet></router-outlet>
        </div>
      </main>

      <!-- SIDEBAR NAVIGATION (RIGHT) -->
      <aside class="w-72 bg-white border-l border-gray-100 hidden md:flex flex-col h-full shadow-[-4px_0_24px_rgba(0,0,0,0.02)] z-20 order-2">
        <!-- User Info / Logo Area -->
        <div class="p-6 border-b border-gray-50 bg-gray-50/50">
           <div class="flex items-center gap-3 mb-4">
             <img [src]="user()?.avatar" class="w-12 h-12 rounded-full border-2 border-white shadow-sm object-cover">
             <div>
               <h3 class="font-bold text-gray-800 text-sm leading-tight">{{ user()?.name }}</h3>
               <p class="text-xs text-gray-500">Thành viên thân thiết</p>
             </div>
           </div>
           <a routerLink="/" class="block text-xs font-bold text-primary hover:underline text-center">← Quay lại Trang Chủ</a>
        </div>

        <!-- Navigation Links (No Numbers) -->
        <nav class="flex-1 px-4 space-y-2 overflow-y-auto py-4">
          
          <a routerLink="/user/home" routerLinkActive="bg-blue-50 text-primary shadow-sm" class="flex items-center gap-3 px-4 py-3 text-gray-600 rounded-xl hover:bg-gray-50 hover:text-primary transition-all group">
            <div class="w-6 flex justify-center group-hover:scale-110 transition-transform">
               <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"></path></svg>
            </div>
            <span class="font-medium text-sm">Trang Chủ</span>
          </a>

          <a routerLink="/user/services" routerLinkActive="bg-blue-50 text-primary shadow-sm" class="flex items-center gap-3 px-4 py-3 text-gray-600 rounded-xl hover:bg-gray-50 hover:text-primary transition-all group">
            <div class="w-6 flex justify-center group-hover:scale-110 transition-transform">
               <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"></path></svg>
            </div>
            <span class="font-medium text-sm">Dịch Vụ</span>
          </a>

          <a routerLink="/user/products" routerLinkActive="bg-blue-50 text-primary shadow-sm" class="flex items-center gap-3 px-4 py-3 text-gray-600 rounded-xl hover:bg-gray-50 hover:text-primary transition-all group">
             <div class="w-6 flex justify-center group-hover:scale-110 transition-transform">
               <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"></path></svg>
             </div>
             <span class="font-medium text-sm">Sản Phẩm</span>
          </a>

          <a routerLink="/user/orders" routerLinkActive="bg-blue-50 text-primary shadow-sm" class="flex items-center gap-3 px-4 py-3 text-gray-600 rounded-xl hover:bg-gray-50 hover:text-primary transition-all group">
            <div class="w-6 flex justify-center group-hover:scale-110 transition-transform">
               <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01"></path></svg>
            </div>
            <span class="font-medium text-sm">Đơn Hàng</span>
          </a>

          <a routerLink="/user/notifications" routerLinkActive="bg-blue-50 text-primary shadow-sm" class="flex items-center gap-3 px-4 py-3 text-gray-600 rounded-xl hover:bg-gray-50 hover:text-primary transition-all group">
            <div class="w-6 flex justify-center group-hover:scale-110 transition-transform relative">
               <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9"></path></svg>
               <span class="absolute -top-1 -right-1 w-2.5 h-2.5 bg-red-500 rounded-full border-2 border-white"></span>
            </div>
            <span class="font-medium text-sm">Thông Báo</span>
          </a>

          <a routerLink="/user/profile" routerLinkActive="bg-blue-50 text-primary shadow-sm" class="flex items-center gap-3 px-4 py-3 text-gray-600 rounded-xl hover:bg-gray-50 hover:text-primary transition-all group">
            <div class="w-6 flex justify-center group-hover:scale-110 transition-transform">
               <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"></path></svg>
            </div>
            <span class="font-medium text-sm">Cá Nhân</span>
          </a>
        </nav>

        <!-- Footer Area -->
        <div class="p-4 border-t border-gray-100">
          <button (click)="logout()" class="flex items-center gap-3 px-4 py-3 w-full text-red-500 bg-red-50 hover:bg-red-100 rounded-xl transition-all font-bold text-sm">
            <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1"></path></svg>
            Đăng xuất
          </button>
        </div>
      </aside>
    </div>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class UserLayoutComponent {
  private dataService = inject(DataService);
  private router = inject(Router);
  user = this.dataService.currentUser;

  logout() {
    this.dataService.logout();
    this.router.navigate(['/']);
  }
}