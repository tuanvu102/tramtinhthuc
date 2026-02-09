import { Component, inject, signal, ChangeDetectionStrategy } from '@angular/core';
import { DataService, Product } from '../../../services/data.service';
import { CurrencyPipe } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-product-list',
  standalone: true,
  imports: [CurrencyPipe, FormsModule],
  template: `
    <div class="space-y-6">
      <div class="flex justify-between items-center">
        <div>
          <h2 class="text-2xl font-bold text-gray-800">Quản lý Sản phẩm</h2>
          <p class="text-gray-500">Danh sách tất cả sản phẩm trong hệ thống</p>
        </div>
        <button (click)="openCreateModal()" class="bg-primary hover:bg-opacity-90 text-white px-4 py-2 rounded-lg flex items-center gap-2">
          <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4"></path></svg>
          Thêm sản phẩm
        </button>
      </div>

      <!-- Table -->
      <div class="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
        <table class="w-full text-left">
          <thead class="bg-gray-50 text-gray-500 font-medium text-xs uppercase tracking-wider">
            <tr>
              <th class="px-6 py-4">Sản phẩm</th>
              <th class="px-6 py-4">Giá bán</th>
              <th class="px-6 py-4">Tồn kho</th>
              <th class="px-6 py-4 text-right">Hành động</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-gray-100">
            @for (product of products(); track product.id) {
              <tr class="hover:bg-gray-50 transition-colors">
                <td class="px-6 py-4">
                  <div class="flex items-center gap-4">
                    <img [src]="product.image" alt="" class="w-12 h-12 rounded-lg object-cover bg-gray-100">
                    <div>
                      <div class="font-medium text-gray-900">{{ product.name }}</div>
                      <div class="text-xs text-gray-500">ID: {{ product.id }}</div>
                    </div>
                  </div>
                </td>
                <td class="px-6 py-4 text-gray-600 font-medium">
                  {{ product.price | currency:'VND':'symbol':'1.0-0' }}
                </td>
                <td class="px-6 py-4">
                  <span [class]="product.stock < 5 ? 'bg-red-100 text-red-600' : 'bg-green-100 text-green-600'" class="px-3 py-1 rounded-full text-xs font-medium">
                    {{ product.stock }}
                  </span>
                </td>
                <td class="px-6 py-4 text-right">
                  <button (click)="editProduct(product)" class="text-blue-600 hover:text-blue-800 font-medium mr-4">Sửa</button>
                  <button (click)="deleteProduct(product.id)" class="text-red-500 hover:text-red-700 font-medium">Xóa</button>
                </td>
              </tr>
            }
          </tbody>
        </table>
      </div>

      <!-- Simple Dialog/Modal for Create/Edit -->
      @if (isModalOpen()) {
        <div class="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50">
          <div class="bg-white rounded-xl shadow-2xl w-full max-w-lg p-6">
            <h3 class="text-xl font-bold mb-4">{{ editingId() ? 'Sửa sản phẩm' : 'Thêm sản phẩm mới' }}</h3>
            
            <div class="space-y-4">
              <div>
                <label class="block text-sm font-medium text-gray-700 mb-1">Tên sản phẩm</label>
                <input type="text" [(ngModel)]="formName" class="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-primary">
              </div>
              
              <div class="grid grid-cols-2 gap-4">
                <div>
                  <label class="block text-sm font-medium text-gray-700 mb-1">Giá (VNĐ)</label>
                  <input type="number" [(ngModel)]="formPrice" class="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-primary">
                </div>
                <div>
                  <label class="block text-sm font-medium text-gray-700 mb-1">Tồn kho</label>
                  <input type="number" [(ngModel)]="formStock" class="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-primary">
                </div>
              </div>
              
              <div>
                <label class="block text-sm font-medium text-gray-700 mb-1">URL Ảnh</label>
                <input type="text" [(ngModel)]="formImage" class="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-primary">
              </div>
            </div>

            <div class="mt-6 flex justify-end gap-3">
              <button (click)="closeModal()" class="px-4 py-2 text-gray-600 hover:bg-gray-100 rounded-lg">Hủy</button>
              <button (click)="saveProduct()" class="px-4 py-2 bg-primary text-white rounded-lg hover:bg-opacity-90">
                {{ editingId() ? 'Cập nhật' : 'Tạo mới' }}
              </button>
            </div>
          </div>
        </div>
      }
    </div>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class ProductListComponent {
  private dataService = inject(DataService);
  products = this.dataService.products;

  // Modal State
  isModalOpen = signal(false);
  editingId = signal<string | null>(null);

  // Form State
  formName = '';
  formPrice = 0;
  formStock = 0;
  formImage = '';

  openCreateModal() {
    this.editingId.set(null);
    this.resetForm();
    this.isModalOpen.set(true);
  }

  editProduct(product: Product) {
    this.editingId.set(product.id);
    this.formName = product.name;
    this.formPrice = product.price;
    this.formStock = product.stock;
    this.formImage = product.image;
    this.isModalOpen.set(true);
  }

  closeModal() {
    this.isModalOpen.set(false);
  }

  deleteProduct(id: string) {
    if (confirm('Bạn có chắc chắn muốn xóa sản phẩm này?')) {
      this.dataService.deleteProduct(id);
    }
  }

  saveProduct() {
    if (this.editingId()) {
      this.dataService.updateProduct(this.editingId()!, {
        name: this.formName,
        price: this.formPrice,
        stock: this.formStock,
        image: this.formImage
      });
    } else {
      this.dataService.addProduct({
        name: this.formName,
        price: this.formPrice,
        stock: this.formStock,
        image: this.formImage || 'https://picsum.photos/200/200'
      });
    }
    this.closeModal();
  }

  private resetForm() {
    this.formName = '';
    this.formPrice = 0;
    this.formStock = 0;
    this.formImage = '';
  }
}