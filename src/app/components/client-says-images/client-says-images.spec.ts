import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ClientSaysImages } from './client-says-images';

describe('ClientSaysImages', () => {
  let component: ClientSaysImages;
  let fixture: ComponentFixture<ClientSaysImages>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ClientSaysImages]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ClientSaysImages);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
