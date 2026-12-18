import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable, tap } from 'rxjs';
import {
  EPropertyCategory,
  IBooking,
  IOverview,
  IProperty,
  IPropertyListItem,
  PropertyPayload,
} from '../models/stay-admin.model';

@Injectable({ providedIn: 'root' })
export class ApiService {
  private readonly http = inject(HttpClient);
  private readonly baseUrl = 'http://localhost:3000';
  private readonly tokenKey = 'stayadmin_token';
  private readonly userKey = 'stayadmin_user';

  // --- AUTENTIKÁCIÓ ---

  public login(username: string, password: string): Observable<{ token: string }> {
    return this.http
      .post<{ token: string }>(`${this.baseUrl}/auth/login`, { username, password })
      .pipe(
        tap((response) => {
          localStorage.setItem(this.tokenKey, response.token);
          localStorage.setItem(this.userKey, username);
        })
      );
  }

  public logout(): void {
    localStorage.removeItem(this.tokenKey);
    localStorage.removeItem(this.userKey);
  }

  public getToken(): string | null {
    return localStorage.getItem(this.tokenKey);
  }

  public getUsername(): string {
    return localStorage.getItem(this.userKey) || 'Admin';
  }

  public isLoggedIn(): boolean {
    return !!this.getToken();
  }

  // --- SZÁLLÁSHELYEK ---

  public getProperties(name?: string, category?: string): Observable<IPropertyListItem[]> {
    let params = new HttpParams();
    if (name && name.trim() !== '') {
      params = params.set('name', name.trim());
    }
    if (category && category !== '') {
      params = params.set('category', category as EPropertyCategory);
    }
    return this.http.get<IPropertyListItem[]>(`${this.baseUrl}/properties`, { params });
  }

  public getPropertyById(id: string): Observable<IProperty> {
    return this.http.get<IProperty>(`${this.baseUrl}/properties/${id}`);
  }

  public createProperty(data: PropertyPayload): Observable<IProperty> {
    return this.http.post<IProperty>(`${this.baseUrl}/properties`, data);
  }

  public updateProperty(id: string, data: PropertyPayload): Observable<IProperty> {
    return this.http.put<IProperty>(`${this.baseUrl}/properties/${id}`, data);
  }

  public deleteProperty(id: string): Observable<void> {
    return this.http.delete<void>(`${this.baseUrl}/properties/${id}`);
  }

  public getPropertyOverview(id: string): Observable<IOverview> {
    return this.http.get<IOverview>(`${this.baseUrl}/properties/${id}/overview`);
  }

  // --- FOGLALÁSOK ---

  public getBookings(): Observable<IBooking[]> {
    return this.http.get<IBooking[]>(`${this.baseUrl}/bookings`);
  }

  public confirmBooking(id: string): Observable<void> {
    return this.http.post<void>(`${this.baseUrl}/bookings/${id}/confirm`, {});
  }

  public cancelBooking(id: string): Observable<void> {
    return this.http.post<void>(`${this.baseUrl}/bookings/${id}/cancel`, {});
  }
}