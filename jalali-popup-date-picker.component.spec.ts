import { ComponentFixture, TestBed } from '@angular/core/testing';

import { JalaliPopupDatePickerComponent } from './jalali-popup-date-picker.component';

describe('JalaliPopupDatePickerComponent', () => {
  let component: JalaliPopupDatePickerComponent;
  let fixture: ComponentFixture<JalaliPopupDatePickerComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [JalaliPopupDatePickerComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(JalaliPopupDatePickerComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
