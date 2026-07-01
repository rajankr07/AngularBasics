import { Component } from '@angular/core';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css'],
})
export class AppComponent {
  count = 0;

  counter(action: string) {
    if (action === 'minus') {
      this.count > 0 && this.count--;
      this.subAlert();
    } else {
      this.count++;
      this.additionAlert();
    }
  }

  showalert() {
    alert('hi rajan');
  }

  additionAlert() {
    alert('number-increased');
  }
  subAlert() {
    alert('number-decreased');
  }
}
