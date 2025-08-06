import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { environment } from '../../../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class HomeService {
  private readonly baseURL = environment.apiUrl;
  private readonly greetingUrl = `${this.baseURL}/greeting`;

  readonly httpClient: HttpClient = inject(HttpClient);

  greeting() {
    return this.httpClient.get<string>(this.greetingUrl, {
      observe: 'response'
    });
  }
}
