import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ClientsSays } from './clients-says';

describe('ClientsSays', () => {
  let component: ClientsSays;
  let fixture: ComponentFixture<ClientsSays>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ClientsSays]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ClientsSays);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
