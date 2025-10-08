import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { ThreeDVisualzationComponent } from './components/3d-floor/3d-floor.component';
@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, ThreeDVisualzationComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss'
})
export class AppComponent {
  title = 'hospital-floor-3d';
}
