import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';

@Component({
  selector: 'app-history',
  imports: [CommonModule],
  templateUrl: './history.html',
  styleUrl: './history.scss',
})
export class History {
  Bouncer = [
    { url: '/assets/images/history/svg1.png', alt: 'svg-img', text: 'Beverage Varieties' },
    { url: '/assets/images/history/svg2.png', alt: 'svg-img', text: 'Coffee Types' },
    { url: '/assets/images/history/svg3.png', alt: 'svg-img', text: 'French Bakery' },
  ]

  textString = "HOUSE RESTAURANT CAFFEE SHOP      "; 
  letters = this.textString.split('');
}
