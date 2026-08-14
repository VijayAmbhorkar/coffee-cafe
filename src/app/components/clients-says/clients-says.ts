import { Component, signal, viewChild } from '@angular/core';
import {
  NgbCarousel,
  NgbCarouselModule,
  NgbSlideEvent,
  NgbSlideEventSource
} from '@ng-bootstrap/ng-bootstrap';

@Component({
  selector: 'app-clients-says',
  imports: [NgbCarouselModule],
  templateUrl: './clients-says.html',
  styleUrl: './clients-says.scss',
})
export class ClientsSays {
  readonly paused = signal(false);
  readonly unpauseOnArrow = signal(false);
  readonly pauseOnIndicator = signal(false);
  readonly pauseOnHover = signal(true);
  readonly pauseOnFocus = signal(true);

  // This will now match perfectly with your template #carousel
  readonly carousel = viewChild.required<NgbCarousel>('carousel');


  togglePaused() {
    if (this.paused()) {
      this.carousel().cycle();
    } else {
      this.carousel().pause();
    }
    this.paused.update((v) => !v);
  }

  onSlide(slideEvent: NgbSlideEvent) {
    if (
      this.unpauseOnArrow() &&
      slideEvent.paused &&
      (slideEvent.source === NgbSlideEventSource.ARROW_LEFT || slideEvent.source === NgbSlideEventSource.ARROW_RIGHT)
    ) {
      this.togglePaused();
    }
    if (this.pauseOnIndicator() && !slideEvent.paused && slideEvent.source === NgbSlideEventSource.INDICATOR) {
      this.togglePaused();
    }
  }

  prevSlide() {
    this.carousel()?.prev();
  }

  nextSlide() {
    this.carousel()?.next();
  }
}
