import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-category-nav',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './category-nav.component.html',
  styleUrl: './category-nav.component.css'
})
export class CategoryNavComponent {
  @Input() categories: { id: string; name: string; image?: string }[] = [];
  @Output() categorySelected = new EventEmitter<string>();

  onCategoryClick(categoryId: string): void {
    this.categorySelected.emit(categoryId);
  }
}
