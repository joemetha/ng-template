import { Component, inject, signal, WritableSignal } from '@angular/core';
import { NxCardModule } from '@allianz/ng-aquila/card';
import { NxButtonModule } from '@allianz/ng-aquila/button';
import { HomeService } from './services/home.service';
import { NxGridModule } from '@allianz/ng-aquila/grid';
@Component({
  selector: 'app-home',
  imports: [NxGridModule, NxCardModule, NxButtonModule],
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss'
})
export class HomeComponent {
  protected homeService = inject(HomeService);
  greetingMessages: WritableSignal<string> = signal('');

  getGreeting() {
    this.homeService.greeting().subscribe({
      next: response => {
        this.greetingMessages.set(response.body || '');
      },
      error: error => {
        console.error('Error fetching greeting:', error);
        this.greetingMessages.set($localize`:@@home.error.fetch-greeting:Error fetching greeting`);
      }
    });
  }

  resetGreeting() {
    console.log('Resetting greeting message');
    this.greetingMessages.set('');
  }
}
