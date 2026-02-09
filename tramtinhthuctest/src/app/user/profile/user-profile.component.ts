import { Component, inject, ChangeDetectionStrategy } from '@angular/core';
import { DataService } from '../../../services/data.service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-user-profile',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="space-y-6">
      <h2 class="text-2xl font-bold text-gray-800">Hồ Sơ Cá Nhân</h2>

      <div class="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 flex flex-col md:flex-row gap-8 items-start">
        <!-- Avatar Section -->
        <div class="flex flex-col items-center gap-4">
          <div class="w-32 h-32 rounded-full border-4 border-white shadow-lg overflow-hidden relative group">
            <img [src]="user()?.avatar" class="w-full h-full object-cover">
            <div class="absolute inset-0 bg-black/30 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer">
              <svg class="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z"></path><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 13a3 3 0 11-6 0 3 3 0 016 0z"></path></svg>
            </div>
          </div>
          <button class="text-sm text-primary font-bold hover:underline">Thay đổi ảnh đại diện</button>
        </div>

        <!-- Form Section -->
        <div class="flex-1 w-full space-y-4">
          <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label class="block text-sm font-bold text-gray-700 mb-1">Họ và tên</label>
              <input type="text" [value]="user()?.name" class="w-full border border-gray-300 rounded-lg px-4 py-2 bg-gray-50">
            </div>
            <div>
              <label class="block text-sm font-bold text-gray-700 mb-1">Tên đăng nhập</label>
              <input type="text" [value]="user()?.username" disabled class="w-full border border-gray-300 rounded-lg px-4 py-2 bg-gray-100 text-gray-500 cursor-not-allowed">
            </div>
          </div>

          <div>
             <label class="block text-sm font-bold text-gray-700 mb-1">Email</label>
             <input type="email" [value]="user()?.email || 'Chưa cập nhật'" class="w-full border border-gray-300 rounded-lg px-4 py-2 bg-gray-50">
          </div>

          <div class="pt-4 border-t border-gray-100">
            <h3 class="font-bold text-gray-800 mb-3">Cài đặt khác</h3>
            <div class="flex items-center justify-between py-2">
              <span class="text-gray-600">Ngôn ngữ</span>
              <select class="border border-gray-300 rounded-lg px-2 py-1 text-sm">
                <option>Tiếng Việt</option>
                <option>English</option>
              </select>
            </div>
            <div class="flex items-center justify-between py-2">
              <span class="text-gray-600">Đổi mật khẩu</span>
              <button class="text-primary font-bold text-sm hover:underline">Cập nhật</button>
            </div>
          </div>

          <div class="flex justify-end pt-4">
            <button class="bg-primary text-white px-6 py-2 rounded-lg font-bold hover:bg-opacity-90 transition-all">Lưu Thay Đổi</button>
          </div>
        </div>
      </div>
    </div>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class UserProfileComponent {
  dataService = inject(DataService);
  user = this.dataService.currentUser;
}