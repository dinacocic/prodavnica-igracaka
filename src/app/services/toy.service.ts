import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Igracka } from '../models/igracka.model';

@Injectable({
  providedIn: 'root'
})
export class ToyService {
  private apiUrl = 'https://toy.pequla.com/api/toy';

  constructor(private http: HttpClient) { }

  getIgracke(): Observable<Igracka[]> {
    return this.http.get<Igracka[]>(this.apiUrl);
  }
}
