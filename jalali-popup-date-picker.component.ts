import { Component, EventEmitter, Output, OnInit, OnDestroy,Input} from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-jalali-popup-date-picker',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './jalali-popup-date-picker.component.html',
  styleUrls: ['./jalali-popup-date-picker.component.scss'],
})
export class JalaliPopupDatePickerComponent implements OnInit, OnDestroy {
  @Input() dateId: 'date1' | 'date2' = 'date1';
@Output() dateSelected = new EventEmitter<{ id: string; value: string }>();

  

  dayNames = ['ش', 'ی', 'د', 'س', 'چ', 'پ', 'ج'];
  months = [
    'فروردین', 'اردیبهشت', 'خرداد', 'تیر',
    'مرداد', 'شهریور', 'مهر', 'آبان',
    'آذر', 'دی', 'بهمن', 'اسفند'
  ];

  year = 1403;
  month = 2;
  selectedDay: number | null = null;

  calendarDays: number[] = [];

  showCalendar = false;
  displayValue = '';

  toggleCalendar() {
    this.showCalendar = !this.showCalendar;
  }
 
  

  confirmDate() {
    if (this.selectedDay) {
      const formatted = `${this.year}/${String(this.month).padStart(2, '0')}/${String(this.selectedDay).padStart(2, '0')}`;
      this.displayValue = formatted;
      this.dateSelected.emit({ id: this.dateId, value: formatted });
      this.showCalendar = false;
    }
  }

  isSelected(day: number): boolean {
    return day === this.selectedDay;
  }

  selectDate(day: number) {
    this.selectedDay = day;
    this.confirmDate(); // بلافاصله بعد از انتخاب روز، تاریخ تایید و تقویم بسته می‌شود
  }
  
  prevMonth() {
    if (this.month === 1) {
      this.month = 12;
      this.year -= 1;
    } else {
      this.month--;
    }
    this.generateCalendar();
  }

  nextMonth() {
    if (this.month === 12) {
      this.month = 1;
      this.year += 1;
    } else {
      this.month++;
    }
    this.generateCalendar();
  }

  getDaysInMonth(year: number, month: number): number {
    if (month <= 6) return 31;
    if (month <= 11) return 30;
    return this.isLeapYear(year) ? 30 : 29;
  }

  isLeapYear(year: number): boolean {
    const mod = year % 33;
    return [1, 5, 9, 13, 17, 22, 26, 30].includes(mod);
  }

  getFirstWeekdayOfMonth(): number {
    // ساده‌سازی شده: فقط برای نمونه، همیشه شنبه شروع می‌شه
    return 0; // شنبه
  }

  generateCalendar() {
    const daysInMonth = this.getDaysInMonth(this.year, this.month);
    const start = this.getFirstWeekdayOfMonth();

    const emptyCells = Array(start).fill(0);
    const days = Array.from({ length: daysInMonth }, (_, i) => i + 1);
    this.calendarDays = [...emptyCells, ...days];
  }

  ngOnInit() {
    
    this.generateCalendar();
    document.addEventListener('click', this.handleOutsideClick);
  }

  ngOnDestroy() {
    document.removeEventListener('click', this.handleOutsideClick);
  }

  handleOutsideClick = () => {
    this.showCalendar = false;
  };

  years = Array.from({ length: 50 }, (_, i) => 1400 + i);


  toPersianNumber(input: number | string): string {
    return String(input).replace(/\d/g, d => '۰۱۲۳۴۵۶۷۸۹'[parseInt(d)]);
  }
clearDate() {
  this.displayValue = '';
  this.selectedDay = null;
  this.showCalendar = false;
  this.dateSelected.emit({ id: this.dateId, value: '' });  // اطلاع‌رسانی به والد
}

  
}
