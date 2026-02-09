import { Component, inject, ChangeDetectionStrategy, signal } from '@angular/core';
import { RouterOutlet, RouterLink, RouterLinkActive, Router } from '@angular/router';
import { DataService } from '../../services/data.service';
import { ReactiveFormsModule, FormBuilder, Validators, AbstractControl, ValidationErrors } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-main-layout',
  standalone: true,
  imports: [RouterOutlet, RouterLink, RouterLinkActive, ReactiveFormsModule, CommonModule],
  template: `
    <div class="min-h-screen flex flex-col bg-background font-sans">
      <!-- HEADER (Fixed/Sticky) -->
      <header class="sticky top-0 z-50 bg-white/95 backdrop-blur-sm border-b border-gray-100 shadow-sm transition-all duration-300">
        <div class="container mx-auto px-4 h-16 flex items-center justify-between">
          
          <!-- LOGO (Left) -->
          <a routerLink="/" class="flex items-center gap-2 group">
             <div class="w-8 h-8 bg-primary rounded-lg flex items-center justify-center text-white font-bold text-xl group-hover:bg-accent transition-colors">
               T
             </div>
             <span class="text-xl font-bold text-primary tracking-tight group-hover:text-accent transition-colors">Trạm Tỉnh Thức</span>
          </a>

          <!-- DESKTOP NAVIGATION (Right) -->
          <nav class="hidden md:flex items-center gap-8">
            <a routerLink="/" class="text-gray-600 hover:text-primary font-medium text-sm uppercase tracking-wide transition-colors">Trang Chủ</a>
            <a href="#" class="text-gray-600 hover:text-primary font-medium text-sm uppercase tracking-wide transition-colors">Dịch Vụ</a>
            <a href="#products" class="text-gray-600 hover:text-primary font-medium text-sm uppercase tracking-wide transition-colors">Sản Phẩm</a>
            <a href="#blogs" class="text-gray-600 hover:text-primary font-medium text-sm uppercase tracking-wide transition-colors">Góc Tỉnh Thức</a>
            
            @if (user()) {
               <!-- Logged In View -->
               <div class="flex items-center gap-2 pl-4 border-l border-gray-200">
                  <div class="text-right leading-tight">
                    <span class="block text-sm font-bold text-primary">{{ user()?.name }}</span>
                    <span class="block text-[10px] text-gray-500 uppercase tracking-wider">{{ user()?.role }}</span>
                  </div>
                  <button (click)="navigateToDashboard()" class="ml-2 w-8 h-8 rounded-full bg-gray-100 hover:bg-blue-50 flex items-center justify-center transition-colors" title="Vào Dashboard">
                     <img [src]="user()?.avatar" class="w-full h-full rounded-full object-cover">
                  </button>
               </div>
            } @else {
               <!-- Guest View -->
               <button (click)="showLoginModal('login')" class="bg-primary hover:bg-accent text-white px-5 py-2 rounded-full font-medium text-sm transition-all shadow-lg hover:shadow-xl transform hover:-translate-y-0.5">
                 Đăng Nhập / Đăng Ký
               </button>
            }
          </nav>

          <!-- MOBILE MENU BUTTON -->
          <button class="md:hidden text-gray-600">
            <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16"></path></svg>
          </button>
        </div>
      </header>

      <!-- MAIN CONTENT -->
      <main class="flex-1">
        <router-outlet></router-outlet>
      </main>

      <!-- FOOTER -->
      <footer class="bg-primary text-white pt-12 pb-6">
        <div class="container mx-auto px-4 grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          <div>
            <h3 class="text-xl font-bold mb-4">Trạm Tỉnh Thức</h3>
            <p class="text-gray-300 text-sm leading-relaxed">Nơi chữa lành tâm hồn, cung cấp các sản phẩm và dịch vụ giúp bạn tìm lại sự cân bằng trong cuộc sống.</p>
          </div>
          <div>
            <h4 class="font-bold mb-4 uppercase text-sm tracking-wider">Liên kết</h4>
            <ul class="space-y-2 text-gray-300 text-sm">
              <li><a href="#" class="hover:text-accent">Về chúng tôi</a></li>
              <li><a href="#" class="hover:text-accent">Chính sách bảo mật</a></li>
            </ul>
          </div>
          <div>
            <h4 class="font-bold mb-4 uppercase text-sm tracking-wider">Hỗ trợ</h4>
            <ul class="space-y-2 text-gray-300 text-sm">
              <li><a href="#" class="hover:text-accent">Hướng dẫn mua hàng</a></li>
              <li><a href="#" class="hover:text-accent">Thanh toán & Vận chuyển</a></li>
            </ul>
          </div>
          <div>
            <h4 class="font-bold mb-4 uppercase text-sm tracking-wider">Liên hệ</h4>
            <p class="text-gray-300 text-sm mb-2">Hotline: 1900 xxxx</p>
            <p class="text-gray-300 text-sm">Email: contact@tramtinhthuc.vn</p>
          </div>
        </div>
        <div class="border-t border-white/10 pt-6 text-center text-gray-400 text-xs">
          &copy; 2024 Trạm Tỉnh Thức. All rights reserved.
        </div>
      </footer>

      <!-- SMART AUTH MODAL -->
      @if (authMode() !== 'hidden') {
        <div class="fixed inset-0 z-[100] flex items-center justify-center bg-primary/40 backdrop-blur-sm p-4 animate-[fadeIn_0.2s_ease-out]">
          <div class="bg-white rounded-2xl shadow-2xl w-full max-w-md overflow-hidden relative animate-[scaleIn_0.3s_ease-out]">
            
            <!-- Close Button -->
            <button (click)="closeLoginModal()" class="absolute top-4 right-4 z-10 text-gray-400 hover:text-gray-600 bg-gray-100 hover:bg-gray-200 rounded-full p-2 transition-colors">
              <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path></svg>
            </button>
            
            <!-- Dynamic Content based on authMode -->
            <div class="p-8">
              
              <!-- 1. LOGIN VIEW -->
              @if (authMode() === 'login') {
                <div class="text-center mb-8">
                  <h2 class="text-2xl font-bold text-primary">Chào Mừng Trở Lại</h2>
                  <p class="text-gray-500 text-sm mt-1">Đăng nhập để sử dụng dịch vụ & mua sắm</p>
                </div>

                @if (loginError()) {
                  <div class="mb-4 p-3 bg-red-50 text-red-500 text-sm rounded-lg flex items-center gap-2">
                     <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
                     {{ loginError() }}
                  </div>
                }

                <form [formGroup]="loginForm" (ngSubmit)="onLogin()" class="space-y-5">
                  <div class="space-y-1">
                    <label class="block text-sm font-medium text-gray-700">Tên đăng nhập / Email</label>
                    <input formControlName="username" type="text" class="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all" placeholder="Ví dụ: tramtinhthuc">
                  </div>
                  
                  <div class="space-y-1">
                    <label class="block text-sm font-medium text-gray-700">Mật khẩu</label>
                    <input formControlName="password" type="password" class="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all" placeholder="••••••••">
                  </div>

                  <div class="flex items-center justify-between text-sm">
                    <label class="flex items-center gap-2 cursor-pointer text-gray-600">
                      <input type="checkbox" class="rounded border-gray-300 text-primary focus:ring-primary">
                      <span>Ghi nhớ tôi</span>
                    </label>
                    <button type="button" (click)="switchMode('forgot')" class="text-accent font-medium hover:underline">Quên mật khẩu?</button>
                  </div>
                  
                  <button type="submit" [disabled]="loginForm.invalid" class="w-full bg-primary hover:bg-[#0a3554] disabled:bg-gray-300 text-white font-bold py-3 rounded-lg shadow-lg shadow-blue-900/20 transition-all flex justify-center items-center gap-2">
                    Đăng Nhập
                  </button>
                </form>

                <p class="text-center text-sm text-gray-500 mt-6">
                  Chưa có tài khoản? <button (click)="switchMode('register')" class="text-primary font-bold hover:underline">Đăng ký ngay</button>
                </p>
              }

              <!-- 2. REGISTER VIEW -->
              @if (authMode() === 'register') {
                <div class="text-center mb-6">
                  <h2 class="text-2xl font-bold text-primary">Tạo Tài Khoản Mới</h2>
                  <p class="text-gray-500 text-sm mt-1">Lưu ý: Mỗi Email/SĐT chỉ tạo tối đa 2 tài khoản</p>
                </div>

                @if (loginError()) {
                   <div class="mb-4 p-3 bg-red-50 text-red-500 text-xs rounded-lg text-center font-bold">
                     {{ loginError() }}
                   </div>
                }

                <form [formGroup]="registerForm" (ngSubmit)="onRegister()" class="space-y-4">
                  <div class="space-y-1">
                    <label class="block text-sm font-medium text-gray-700">Tên đăng nhập (Duy nhất)</label>
                    <input formControlName="username" type="text" class="w-full border border-gray-300 rounded-lg px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all" placeholder="nguyenvana">
                    @if (registerForm.get('username')?.touched && registerForm.get('username')?.invalid) {
                      <p class="text-red-500 text-xs">Tên đăng nhập tối thiểu 4 ký tự</p>
                    }
                  </div>

                  <div class="space-y-1">
                    <label class="block text-sm font-medium text-gray-700">Email / Số điện thoại</label>
                    <input formControlName="email" type="text" class="w-full border border-gray-300 rounded-lg px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all" placeholder="email@example.com">
                  </div>

                  <div class="grid grid-cols-2 gap-4">
                    <div class="space-y-1">
                      <label class="block text-sm font-medium text-gray-700">Mật khẩu</label>
                      <input formControlName="password" type="password" class="w-full border border-gray-300 rounded-lg px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all">
                    </div>
                    <div class="space-y-1">
                      <label class="block text-sm font-medium text-gray-700">Nhập lại</label>
                      <input formControlName="confirmPassword" type="password" class="w-full border border-gray-300 rounded-lg px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all">
                    </div>
                  </div>
                  
                  @if (registerForm.errors?.['mismatch'] && registerForm.get('confirmPassword')?.touched) {
                     <p class="text-red-500 text-xs text-center">Mật khẩu nhập lại không khớp</p>
                  }

                  <button type="submit" [disabled]="registerForm.invalid" class="w-full bg-accent hover:bg-[#ff6b52] disabled:bg-gray-300 text-white font-bold py-3 rounded-lg shadow-lg shadow-orange-500/20 transition-all mt-2">
                    Đăng Ký Thành Viên
                  </button>
                </form>

                <p class="text-center text-sm text-gray-500 mt-6">
                  Đã có tài khoản? <button (click)="switchMode('login')" class="text-primary font-bold hover:underline">Đăng nhập</button>
                </p>
              }

              <!-- 3. FORGOT PASSWORD VIEW -->
              @if (authMode() === 'forgot') {
                <div class="text-center mb-8">
                  <div class="w-16 h-16 bg-blue-50 rounded-full flex items-center justify-center mx-auto mb-4 text-primary">
                    <svg class="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 7a2 2 0 012 2m4 0a6 6 0 01-7.743 5.743L11.536 19.464a2.25 2.25 0 01-2.913.682l-.936-.583a2.25 2.25 0 01-.84-2.83l.84-2.831a2.25 2.25 0 01.682-2.912l1.32-1.321A6.002 6.002 0 0115 7zm-5 5a2 2 0 114 0 2 2 0 01-4 0z"></path></svg>
                  </div>
                  <h2 class="text-2xl font-bold text-gray-800">Quên Mật Khẩu?</h2>
                  <p class="text-gray-500 text-sm mt-1 px-4">Nhập email để nhận lại mật khẩu.</p>
                </div>

                @if (forgotMessage()) {
                  <div class="mb-6 p-4 bg-green-50 border border-green-100 rounded-xl text-center">
                    <p class="text-green-600 font-medium mb-2">Thành công!</p>
                    <p class="text-green-700 text-sm">{{ forgotMessage() }}</p>
                    <button (click)="switchMode('login')" class="mt-3 text-xs bg-white border border-green-200 text-green-700 px-3 py-1 rounded-full hover:bg-green-100 transition-colors">Quay lại đăng nhập</button>
                  </div>
                } @else {
                  <form [formGroup]="forgotForm" (ngSubmit)="onForgot()" class="space-y-6">
                    <div class="space-y-1">
                      <label class="block text-sm font-medium text-gray-700">Email hoặc Tên đăng nhập</label>
                      <input formControlName="email" type="text" class="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all">
                    </div>

                    <button type="submit" [disabled]="forgotForm.invalid" class="w-full bg-primary hover:bg-[#0a3554] disabled:bg-gray-300 text-white font-bold py-3 rounded-lg shadow-lg shadow-blue-900/20 transition-all">
                      Gửi Mật Khẩu Mới
                    </button>
                  </form>
                }
                
                @if (!forgotMessage()) {
                   <button (click)="switchMode('login')" class="w-full text-center text-sm text-gray-500 hover:text-gray-800 mt-6 flex items-center justify-center gap-1">
                     Quay lại đăng nhập
                   </button>
                }
              }

            </div>
          </div>
        </div>
      }
    </div>
  `,
  styles: [`
    @keyframes fadeIn {
      from { opacity: 0; }
      to { opacity: 1; }
    }
    @keyframes scaleIn {
      from { opacity: 0; transform: scale(0.95); }
      to { opacity: 1; transform: scale(1); }
    }
  `],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class MainLayoutComponent {
  dataService = inject(DataService);
  fb = inject(FormBuilder);
  router = inject(Router);
  
  user = this.dataService.currentUser;
  
  authMode = signal<'hidden' | 'login' | 'register' | 'forgot'>('hidden');
  loginError = signal<string>('');
  forgotMessage = signal<string>('');

  loginForm = this.fb.group({
    username: ['', Validators.required],
    password: ['', Validators.required]
  });

  registerForm = this.fb.group({
    username: ['', [Validators.required, Validators.minLength(4)]],
    email: ['', [Validators.required]],
    password: ['', [Validators.required, Validators.minLength(6)]],
    confirmPassword: ['', Validators.required]
  }, { validators: this.passwordMatchValidator });

  forgotForm = this.fb.group({
    email: ['', Validators.required]
  });

  passwordMatchValidator(control: AbstractControl): ValidationErrors | null {
    const password = control.get('password');
    const confirmPassword = control.get('confirmPassword');
    return password && confirmPassword && password.value !== confirmPassword.value ? { mismatch: true } : null;
  }

  showLoginModal(mode: 'login' | 'register' = 'login') {
    this.authMode.set(mode);
    this.loginError.set('');
    this.forgotMessage.set('');
    this.loginForm.reset();
    this.registerForm.reset();
    this.forgotForm.reset();
  }

  closeLoginModal() {
    this.authMode.set('hidden');
  }

  switchMode(mode: 'login' | 'register' | 'forgot') {
    this.authMode.set(mode);
    this.loginError.set('');
    this.forgotMessage.set('');
  }

  // LOGIC ĐIỀU HƯỚNG
  navigateToDashboard() {
    const u = this.user();
    if (u?.role === 'ADMIN') {
      this.router.navigate(['/admin/dashboard']);
    } else {
      this.router.navigate(['/user/home']);
    }
  }

  onLogin() {
    if (this.loginForm.valid) {
      const { username, password } = this.loginForm.value;
      const result = this.dataService.login(username!, password!);
      
      if (result.success && result.user) {
        this.closeLoginModal();
        
        // AUTO REDIRECT LOGIC
        if (result.user.role === 'ADMIN') {
           this.router.navigate(['/admin/dashboard']);
        } else {
           // Mặc định là khách hàng -> về trang chủ khách hàng ngay
           this.router.navigate(['/user/home']);
        }

      } else {
        this.loginError.set(result.message || 'Đăng nhập thất bại');
      }
    }
  }

  onRegister() {
    if (this.registerForm.valid) {
      const { username, email, password } = this.registerForm.value;
      
      const result = this.dataService.register({
        username: username!, 
        email: email!, 
        pass: password!
      });

      if (result.success) {
        alert(result.message);
        this.switchMode('login');
      } else {
        this.loginError.set(result.message);
      }
    }
  }

  onForgot() {
    if (this.forgotForm.valid) {
      const { email } = this.forgotForm.value;
      this.dataService.resetPassword(email!);
      this.forgotMessage.set(`Mật khẩu mới đã được gửi tới ${email}.`);
    }
  }

  logout() {
    this.dataService.logout();
    this.router.navigate(['/']);
  }
}