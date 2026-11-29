import { TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { SurveyService } from './survey.service';
import { Survey } from '../models/survey';

describe('SurveyService', () => {
  let service: SurveyService;
  let http: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting()]
    });
    service = TestBed.inject(SurveyService);
    http = TestBed.inject(HttpTestingController);
  });

  afterEach(() => http.verify());

  it('should POST a new survey to the API', () => {
    const survey = { firstName: 'John', lastName: 'Smith' } as Survey;
    let saved: Survey | undefined;
    service.create(survey).subscribe(result => (saved = result));

    const req = http.expectOne('http://localhost:8080/api/surveys');
    expect(req.request.method).toBe('POST');
    expect(req.request.body).toEqual(survey);
    req.flush({ ...survey, id: 1 });

    expect(saved?.id).toBe(1);
  });

  it('should GET all surveys from the API', () => {
    let surveys: Survey[] = [];
    service.getAll().subscribe(result => (surveys = result));

    const req = http.expectOne('http://localhost:8080/api/surveys');
    expect(req.request.method).toBe('GET');
    req.flush([{ id: 1 }, { id: 2 }]);

    expect(surveys.length).toBe(2);
  });
});
