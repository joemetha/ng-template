import { TestBed } from '@angular/core/testing';
import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';
import { HttpResponse } from '@angular/common/http';

import { HomeService } from './home.service';
import { environment } from '../../../../environments/environment';

describe('HomeService', () => {
  let service: HomeService;
  let httpTestingController: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule],
      providers: [HomeService]
    });

    service = TestBed.inject(HomeService);
    httpTestingController = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    httpTestingController.verify();
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('should have correct greeting URL', () => {
    const expectedUrl = `${environment.apiUrl}/greeting`;
    expect(service['greetingUrl']).toBe(expectedUrl);
  });

  describe('greeting', () => {
    it('should make GET request to correct URL', () => {
      const expectedUrl = `${environment.apiUrl}/greeting`;
      const mockResponse = 'Hello, World!';

      service.greeting().subscribe(response => {
        expect(response.body).toBe(mockResponse);
      });

      const req = httpTestingController.expectOne(expectedUrl);
      expect(req.request.method).toBe('GET');
      expect(req.request.params.keys().length).toBe(0);

      req.flush(mockResponse);
    });

    it('should return HttpResponse with observe response option', () => {
      const mockResponse = 'Test greeting';
      const expectedUrl = `${environment.apiUrl}/greeting`;

      service.greeting().subscribe(response => {
        expect(response).toBeInstanceOf(HttpResponse);
        expect(response.body).toBe(mockResponse);
        expect(response.status).toBe(200);
      });

      const req = httpTestingController.expectOne(expectedUrl);
      req.flush(mockResponse, { status: 200, statusText: 'OK' });
    });

    it('should handle empty response', () => {
      const expectedUrl = `${environment.apiUrl}/greeting`;

      service.greeting().subscribe(response => {
        expect(response.body).toBe('');
      });

      const req = httpTestingController.expectOne(expectedUrl);
      req.flush('');
    });

    it('should handle null response', () => {
      const expectedUrl = `${environment.apiUrl}/greeting`;

      service.greeting().subscribe(response => {
        expect(response.body).toBeNull();
      });

      const req = httpTestingController.expectOne(expectedUrl);
      req.flush(null);
    });

    it('should handle HTTP error responses', () => {
      const expectedUrl = `${environment.apiUrl}/greeting`;
      const errorMessage = 'Server error';

      service.greeting().subscribe({
        next: () => fail('Should have failed with 500 error'),
        error: error => {
          expect(error.status).toBe(500);
          expect(error.error).toBe(errorMessage);
        }
      });

      const req = httpTestingController.expectOne(expectedUrl);
      req.flush(errorMessage, { status: 500, statusText: 'Internal Server Error' });
    });
  });
});
