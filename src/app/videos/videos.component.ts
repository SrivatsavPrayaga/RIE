import { Component } from '@angular/core';

@Component({
  selector: 'app-videos',
  standalone: true,
  templateUrl: './videos.component.html',
  styleUrls: ['./videos.component.scss']
})
export class VideosComponent {
  videos = [
    { src: 'assets/videos/rie1.mp4', title: ' Hyd,Kokapet' },
    { src: 'assets/videos/rie2.mp4', title: 'Hyd-Demo,kokapet' }
    // Add more videos as needed
  ];
  currentIndex = 0;

  prevVideo() {
    if (this.currentIndex > 0) {
      this.currentIndex--;
    }
  }

  nextVideo() {
    if (this.currentIndex < this.videos.length - 1) {
      this.currentIndex++;
    }
  }
}
