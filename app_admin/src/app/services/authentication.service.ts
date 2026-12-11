import { Inject, Injectable } from '@angular/core';
import { Observable, tap } from 'rxjs';
import { BROWSER_STORAGE } from '../storage';
import { User } from '../models/user';
import { AuthResponse } from '../models/auth-response';
import { TripDataService } from './trip-data.service';

@Injectable({
  providedIn: 'root',
})
export class AuthenticationService {
  // Setup our storage and service access
  constructor(
    @Inject(BROWSER_STORAGE) private storage: Storage,
    private tripDataService: TripDataService,
  ) {}

  // Variable to handle Authentication Responses
  authResp: AuthResponse = new AuthResponse();

  // Get our token from our Storage provider.
  // The key for our token is 'travlr-token'
  public getToken(): string {
    return this.storage.getItem('travlr-token') || '';
  }

  // Save our token to our Storage provider.
  public saveToken(token: string): void {
    this.storage.setItem('travlr-token', token);
  }

  // Logout of our application and remove the JWT from Storage
  public logout(): void {
    this.storage.removeItem('travlr-token');
  }

  // Read the data stored inside the token (a JWT payload is base64url text)
  private getPayload(token: string): any {
    const base64 = token.split('.')[1].replace(/-/g, '+').replace(/_/g, '/');
    return JSON.parse(atob(base64));
  }

  // Boolean to determine if we are logged in and the token is still valid.
  // Even if we have a token we still have to log in again once it has expired.
  public isLoggedIn(): boolean {
    const token: string = this.getToken();
    if (!token) {
      return false;
    }
    try {
      return this.getPayload(token).exp > Date.now() / 1000;
    } catch {
      return false; // A damaged token counts as logged out
    }
  }

  // Retrieve the current user. Call isLoggedIn() first.
  public getCurrentUser(): User {
    const { email, name } = this.getPayload(this.getToken());
    return { email, name } as User;
  }

  // Login method that leverages the login method in tripDataService.
  // It returns the Observable so the caller can react to success or failure.
  public login(user: User, passwd: string): Observable<AuthResponse> {
    return this.tripDataService.login(user, passwd).pipe(
      tap((value: AuthResponse) => {
        this.authResp = value;
        this.saveToken(value.token);
      }),
    );
  }

  // Register method that leverages the register method in tripDataService.
  // The API logs a new user in immediately upon registration.
  public register(user: User, passwd: string): Observable<AuthResponse> {
    return this.tripDataService.register(user, passwd).pipe(
      tap((value: AuthResponse) => {
        this.authResp = value;
        this.saveToken(value.token);
      }),
    );
  }
}
