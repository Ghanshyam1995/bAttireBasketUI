import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-skeleton-loader',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './skeleton-loader.component.html',
  styleUrl: './skeleton-loader.component.css'
})
export class SkeletonLoaderComponent {
  @Input() type: 'card' | 'list' | 'text' | 'image' = 'card';
  @Input() rows: number = 1;
  @Input() width: string = '100%';
  @Input() height: string = '100%';
}
