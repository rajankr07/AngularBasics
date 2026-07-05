import { Component } from '@angular/core';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css'],
})
export class AppComponent {
  title = 'my-angular-app';

  currentAge = 37;

  fullname = 'Rajan';

  isDisabled = !false;

  profileImage = 'https://documents.iplt20.com/ipl/IPLHeadshot2026/57.png';

  placeholder = 'Enter your text... ';

  counts = 0;

  userName = ""

  sayHello() {
    return ' Good Morning... ';
  }

  incCounts() {
    this.counts++;
  }

  decCounts() {
    this.counts--;
  }

  // passing values :

  greet1(name: string) {
    alert(' Good Morning ' + name);
  }

  updateUserName(event:any){
    this.userName = event.target.value;
  }
}
