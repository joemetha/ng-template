import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting, HttpTestingController } from '@angular/common/http/testing';
import { of, throwError } from 'rxjs';

import { HomeComponent } from './home.component';
import { HomeService } from './services/home.service';

describe('HomeComponent', () => {
  let component: HomeComponent;
  let fixture: ComponentFixture<HomeComponent>;
  let homeService: { greeting: jest.Mock };
  let httpTestingController: HttpTestingController;

  beforeEach(async () => {
    const homeServiceSpy = {
      greeting: jest.fn()
    };

    await TestBed.configureTestingModule({
      imports: [HomeComponent],
      providers: [
        provideHttpClient(),
        provideHttpClientTesting(),
        { provide: HomeService, useValue: homeServiceSpy }
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(HomeComponent);
    component = fixture.componentInstance;
    homeService = homeServiceSpy;
    httpTestingController = TestBed.inject(HttpTestingController);

    fixture.detectChanges();
  });

  afterEach(() => {
    httpTestingController.verify();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should initialize with empty greeting message', () => {
    expect(component.greetingMessages()).toBe('');
  });

  describe('getGreeting', () => {
    it('should set greeting message on successful response', () => {
      const mockResponse = { body: 'Hello, World!' };
      homeService.greeting.mockReturnValue(of(mockResponse));

      component.getGreeting();

      expect(homeService.greeting).toHaveBeenCalled();
      expect(component.greetingMessages()).toBe('Hello, World!');
    });

    it('should handle empty response body', () => {
      const mockResponse = { body: null };
      homeService.greeting.mockReturnValue(of(mockResponse));

      component.getGreeting();

      expect(homeService.greeting).toHaveBeenCalled();
      expect(component.greetingMessages()).toBe('');
    });

    it('should set error message on service error', () => {
      const error = new Error('Network error');
      homeService.greeting.mockReturnValue(throwError(() => error));
      jest.spyOn(console, 'error').mockImplementation();

      component.getGreeting();

      expect(homeService.greeting).toHaveBeenCalled();
      expect(console.error).toHaveBeenCalledWith('Error fetching greeting:', error);
      expect(component.greetingMessages()).toBe('Error fetching greeting');
    });
  });

  describe('resetGreeting', () => {
    it('should reset greeting message to empty string', () => {
      component.greetingMessages.set('Some greeting');
      jest.spyOn(console, 'log').mockImplementation();

      component.resetGreeting();

      expect(component.greetingMessages()).toBe('');
      expect(console.log).toHaveBeenCalledWith('Resetting greeting message');
    });
  });
});
