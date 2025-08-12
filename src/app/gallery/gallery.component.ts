import { Component, OnInit, OnDestroy, Inject, PLATFORM_ID } from '@angular/core';
import { CommonModule, isPlatformBrowser } from '@angular/common';

@Component({
  selector: 'app-gallery',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './gallery.component.html',
  styleUrls: ['./gallery.component.scss']
})
export class GalleryComponent implements OnInit, OnDestroy {
  images = [
    '../../assets/images/kitchen2.png',
    '../../assets/images/kitchen3.jpg',
    '../../assets/images/kitchen.png',
    '../../assets/images/balcony.png',
    '../../assets/images/balcony1.jpg',
    '../../assets/images/sample/s (1).jpeg',
    '../../assets/images/sample/s (2).jpeg',
    '../../assets/images/sample/s (3).jpeg',
    '../../assets/images/sample/s (4).jpeg',
    '../../assets/images/sample/s (5).jpeg',
    '../../assets/images/sample/s (6).jpeg',
    '../../assets/images/sample/s (7).jpeg',
    '../../assets/images/sample/s (8).jpeg',
    '../../assets/images/sample/s (9).jpeg',
    '../../assets/images/sample/s (10).jpeg',
    '../../assets/images/sample/s (11).jpeg'
  ];

  currentIndex = 0;
  autoSlideInterval: any;

  constructor(@Inject(PLATFORM_ID) private platformId: Object) {}

  ngOnInit() {
    if (isPlatformBrowser(this.platformId)) {
      this.startAutoSlide();
    }
  }

  ngOnDestroy() {
    if (this.autoSlideInterval) {
      clearInterval(this.autoSlideInterval);
    }
  }

  startAutoSlide() {
    this.autoSlideInterval = setInterval(() => this.nextImage(), 3000);
  }

  nextImage() {
    this.currentIndex = (this.currentIndex + 1) % this.images.length;
  }

  prevImage() {
    this.currentIndex = (this.currentIndex - 1 + this.images.length) % this.images.length;
  }

  goToImage(index: number) {
    this.currentIndex = index;
  }
}
