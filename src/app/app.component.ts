import { Component } from '@angular/core';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css'],
})
export class AppComponent {
  handelEvent(event: any) {
    console.log(event.target.value);
  }

  handelEventSec(eventName: string) {
    console.log(eventName);
  }
}
