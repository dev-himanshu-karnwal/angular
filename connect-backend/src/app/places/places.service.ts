import { inject, Injectable, signal } from '@angular/core';

import { Place } from './place.model';
import { HttpClient } from '@angular/common/http';
import { catchError, map, Observable, of, tap, throwError } from 'rxjs';
import { ErrorService } from '../shared/error.service';

const BASE_URL = 'http://localhost:3000';

@Injectable({
  providedIn: 'root',
})
export class PlacesService {
  private userPlaces = signal<Place[]>([]);
  private httpClient = inject(HttpClient);
  private errorService = inject(ErrorService);

  loadedUserPlaces = this.userPlaces.asReadonly();

  loadAvailablePlaces() {
    return this.fetchPlaces(
      'places',
      'Something went wrong fetching available places. Please try again later.'
    );
  }

  loadUserPlaces() {
    return this.fetchPlaces(
      'user-places',
      'Something went wrong fetching your favourite places. Please try again later.'
    ).pipe(
      tap({
        next: (userPlaces) => this.userPlaces.set(userPlaces),
      }),
      catchError((error) => {
        console.error(error);
        return throwError(() => new Error('Something went wrong!'));
      })
    );
  }

  addPlaceToUserPlaces(placeId: string): Observable<boolean> {
    if (this.loadedUserPlaces().find((place) => place.id === placeId)) {
      this.errorService.showError('Place already added to your Favourites');
      return of(false);
    }

    return this.httpClient
      .put<{ userPlaces: Place[] }>(`${BASE_URL}/user-places`, {
        placeId,
      })
      .pipe(
        tap((response) => this.userPlaces.set(response.userPlaces)),
        map(() => true),
        catchError((error) => {
          console.error('Error adding place to user places:', error);
          this.errorService.showError(
            'Failed to store place. Please try again later!'
          );
          return of(false);
        })
      );
  }

  removeUserPlace(placeId: string) {
    if (!this.loadedUserPlaces().find((place) => place.id === placeId)) {
      this.errorService.showError('Place not in your Favourites');
      return of(false);
    }

    return this.httpClient
      .delete<{ userPlaces: Place[] }>(`${BASE_URL}/user-places/${placeId}`)
      .pipe(
        tap((response) => this.userPlaces.set(response.userPlaces)),
        map(() => true),
        catchError((error) => {
          console.error('Error removing place from user places:', error);
          this.errorService.showError(
            'Failed to remove place. Please try again later!'
          );
          return of(false);
        })
      );
  }

  private fetchPlaces(url: string, errorMessage: string) {
    return this.httpClient.get<{ places: Place[] }>(`${BASE_URL}/${url}`).pipe(
      map((resData) => resData.places),
      catchError((error) => {
        console.error(error);
        return throwError(() => new Error(errorMessage));
      })
    );
  }
}
