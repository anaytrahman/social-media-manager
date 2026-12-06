import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AlertMessagePopup } from './alert-message-popup';

describe('AlertMessagePopup', () => {
  let component: AlertMessagePopup;
  let fixture: ComponentFixture<AlertMessagePopup>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AlertMessagePopup],
    }).compileComponents();

    fixture = TestBed.createComponent(AlertMessagePopup);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
