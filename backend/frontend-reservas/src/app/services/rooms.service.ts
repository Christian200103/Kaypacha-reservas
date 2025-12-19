import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../environments/environment';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class RoomsService {

  private api = environment.apiUrl;

  constructor(private http: HttpClient) {}

  getRooms(): Observable<any[]> {
    return this.http.get<any[]>(`${this.api}/rooms`);
  }

  getRoomById(id: number): Observable<any> {
    return this.http.get<any>(`${this.api}/rooms/${id}`);
  }
}
