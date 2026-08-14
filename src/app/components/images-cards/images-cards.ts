import { Component } from '@angular/core';

@Component({
  selector: 'app-images-cards',
  imports: [],
  templateUrl: './images-cards.html',
  styleUrl: './images-cards.scss',
})
export class ImagesCards {
  imgList = [
    { url: '/assets/images/client-says/img1.png', alt: 'Image 1' },
    { url: '/assets/images/client-says/img2.png', alt: 'Image 2' },
    { url: '/assets/images/client-says/img3.png', alt: 'Image 3' },
    { url: '/assets/images/client-says/img4.png', alt: 'Image 4' },
  ]
}
