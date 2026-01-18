import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { BehaviorSubject, Observable, tap } from 'rxjs';
import { Session, CreateSessionRequest } from '../models/session.model';
import { environment } from '../../../../environments/environment.prod';


@Injectable({
  providedIn: 'root'
})
export class SessionService {
  private sessionsSubject = new BehaviorSubject<Session[]>([]);
  public sessions$ = this.sessionsSubject.asObservable();
  private apiUrl = `${environment.apiUrl}/sessions`;

  constructor(private http: HttpClient) {
    this.loadSessions();
  }

  getSessions(): Observable<Session[]> {
    return this.sessions$;
  }

  createSession(request: CreateSessionRequest): Observable<Session> {
    return this.http.post<Session>(this.apiUrl, request).pipe(
      tap(newSession => {
        const parsedSession = {
          ...newSession,
          presentationDate: new Date(newSession.presentationDate),
          createdAt: new Date(newSession.createdAt)
        };
        const currentSessions = this.sessionsSubject.value;
        this.sessionsSubject.next([...currentSessions, parsedSession]);
      })
    );
  }

  private loadSessions(): void {
    this.http.get<Session[]>(this.apiUrl).subscribe(sessions => {
      const parsedSessions = sessions.map(session => ({
        ...session,
        presentationDate: new Date(session.presentationDate),
        createdAt: new Date(session.createdAt)
      }));
      this.sessionsSubject.next(parsedSessions);
    });
  }
}