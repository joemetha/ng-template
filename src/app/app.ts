import { Component, signal } from '@angular/core';
import { NxGridModule } from '@allianz/ng-aquila/grid';
import { HomeComponent } from './pages/home/home.component';

@Component({
  selector: 'app-root',
  imports: [NxGridModule, HomeComponent],
  templateUrl: './app.html',
  styleUrl: './app.scss',
  standalone: true
})
export class App {
  protected readonly title = signal('bounded-context-template');
}
