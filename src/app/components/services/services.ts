import { Component, CUSTOM_ELEMENTS_SCHEMA, OnInit } from '@angular/core';
import { register } from 'swiper/element/bundle';


@Component({
  selector: 'app-services',
  standalone: true,
  imports: [],
  templateUrl: './services.html',
  styleUrl: './services.scss',
  schemas: [CUSTOM_ELEMENTS_SCHEMA]
})
export class Services {

  ngOnInit() {
    register();
  }

  // NEW: Object config pointing to your custom DOM wrapper element
  paginationConfig = {
    el: '.pagination-render-target',
    clickable: true,
    type: 'bullets' as const
  };


  CardData = [
    {
      title: 'Fresh coffee steamson Chocolate flavor',
      imgUrl: '/assets/images/coffee-smile/flavor.png',
      smImgUrl: '/assets/images/coffee-smile/svg1.png'
    },
    {
      title: 'Fresh beans top view cup Coffee',
      imgUrl: '/assets/images/coffee-smile/beanes.png',
      smImgUrl: '/assets/images/coffee-smile/svg2.png'
    },
    {
      title: 'Vertical of hot coffee with waffles',
      imgUrl: '/assets/images/coffee-smile/waffles.png',
      smImgUrl: '/assets/images/coffee-smile/svg3.png'
    },
    {
      title: 'Fresh Brewed White Coffee',
      imgUrl: '/assets/images/coffee-smile/brewed.png',
      smImgUrl: '/assets/images/coffee-smile/svg4.png'
    },
  ];
}
