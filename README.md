# 🗓️ Shamsi DatePicker (Angular Component)

A reusable and customizable **Shamsi (Jalali) date picker** component built with Angular. Designed to integrate smoothly into Angular applications, this component provides a user-friendly UI for selecting single dates or date ranges in the Persian calendar format.

---

## ✨ Features

- 📅 Supports **Jalali (Shamsi)** calendar
- 🔁 Optionally select **single date** or **date range**
- 🎨 Fully **customizable** styles and layout
- 🌐 Easy integration with **Reactive Forms**
- ♿️ Keyboard accessible and responsive
- 🔄 Two-way data binding support
- 📦 Lightweight and easy to use

---

### 🔹 5. استفاده (Usage)

```markdown
## 🛠️ Usage

import { MyShamsiDatepickerModule } from 'my-shamsi-datepicker';

@NgModule({
  imports: [
    MyShamsiDatepickerModule
  ]
})
export class AppModule {}
and add this in html
<my-shamsi-datepicker [(ngModel)]="selectedDate"></my-shamsi-datepicker>
