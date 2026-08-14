import { Component, signal, ViewEncapsulation } from '@angular/core';
import {
  NgbNavContent,
  NgbNav,
  NgbNavItem,
  NgbNavLinkButton,
  NgbNavOutlet,
} from '@ng-bootstrap/ng-bootstrap/nav';

@Component({
  selector: 'app-menus',
  imports: [NgbNavContent, NgbNav, NgbNavItem, NgbNavLinkButton, NgbNavOutlet],
  templateUrl: './menus.html',
  styleUrl: './menus.scss',
  encapsulation: ViewEncapsulation.None // <-- Yeh line add karein
})
export class Menus {
  readonly active = signal(1);
  Series=['All', 'Black & White','Cold Coffee','Robusta','Arabica']
  TableContent = [
    {
      img: '/assets/images/menus/classic.png',
      title: 'Classic Latte',
      para: 'Lorem ipsum dolor sit amet, exand to consectetur',
      centerDescription: 'Streamed milk, Water, Dark coffee and Cholate',
      newPrice: '$1.00',
      oldPrice: '$3.00'
    },
    {
      img: '/assets/images/menus/latte.png',
      title: 'Latte/Iced Latte',
      para: 'Lorem ipsum dolor sit amet, exand to consectetur',
      centerDescription: 'espresso with chilled milk, simple syrup, and ice cubes',
      newPrice: '$2.00',
      oldPrice: '$4.00'
    },
    {
      img: '/assets/images/menus/black-coffee.png',
      title: 'Black Coffee',
      para: 'Lorem ipsum dolor sit amet, exand to consectetur',
      centerDescription: 'Coffee pulp, husks, silverskin, peel, and spent coffee',
      newPrice: '$3.00',
      oldPrice: '$5.00',
      dicount: true,
      discPrice: '20% Off',
      marginRight: 'margin-right: 228px;'
    },

    {
      img: '/assets/images/menus/americano.png',
      title: 'Americano',
      para: 'Lorem ipsum dolor sit amet, exand to consectetur',
      centerDescription: 'water and espresso, coffee',
      newPrice: '$4.00',
      oldPrice: '$6.00',
      dicount: true,
      discPrice: '20% Off',
      marginRight: 'margin-right: 228px;'
    },
    {
      img: '/assets/images/menus/cappucino.png',
      title: 'Cappuccino',
      para: 'Lorem ipsum dolor sit amet, exand to consectetur',
      centerDescription: 'espresso. Water, coffee, air and milk',
      newPrice: '$5.00',
      oldPrice: '$8.00',
      slash:false
    }

  ]
}
