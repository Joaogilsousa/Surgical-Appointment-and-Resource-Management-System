import { Component } from '@angular/core';
import { RouterLink, RouterOutlet } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { SocialLoginModule } from "@abacritt/angularx-social-login";

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, FormsModule, RouterLink, SocialLoginModule],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  title = 'lapr5';
  imageUrl = 'https://www.sololearn.com/images/tree.jpg';
  logged_in = false;
  username = '';

  showName() {
    alert(this.username);
  }
}
