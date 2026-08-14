import { Component, CUSTOM_ELEMENTS_SCHEMA, OnInit } from '@angular/core';
import { register } from 'swiper/element/bundle';

@Component({
  selector: 'app-blogs',
  standalone: true,
  imports: [],
  templateUrl: './blogs.html',
  styleUrl: './blogs.scss',
  schemas: [CUSTOM_ELEMENTS_SCHEMA]
})
export class Blogs implements OnInit {

  ngOnInit() {
    register();
  }

  CardData = [
    {
      title: 'White hall buffet menu price address and good review',
      imgUrl: '/assets/images/blogs/img.png',
      date: '09 Aug 2024'
    },
    {
      title: 'White hall buffet menu price address and good review',
      imgUrl: '/assets/images/blogs/img2.png',
      date: '09 Aug 2024'
    },
    {
      title: 'White hall buffet menu price address and good review',
      imgUrl: '/assets/images/blogs/img.png',
      date: '09 Aug 2024'
    },
    {
      title: 'White hall buffet menu price address and good review',
      imgUrl: '/assets/images/blogs/img2.png',
      date: '09 Aug 2024'
    },
  ];
}