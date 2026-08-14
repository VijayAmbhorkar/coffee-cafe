import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ImagesCards } from './images-cards';

describe('ImagesCards', () => {
  let component: ImagesCards;
  let fixture: ComponentFixture<ImagesCards>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ImagesCards]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ImagesCards);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
