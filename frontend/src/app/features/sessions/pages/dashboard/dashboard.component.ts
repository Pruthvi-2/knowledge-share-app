import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatIconModule } from '@angular/material/icon';
import { MatCardModule } from '@angular/material/card';
import { SessionFormComponent } from '../../components/session-form/session-form.component';
import { SessionListComponent } from '../../components/session-list/session-list.component';
import { SessionService } from '../../services/session.service';
import { Observable, Subject } from 'rxjs';
import { map, takeUntil } from 'rxjs/operators';
import { Session } from '../../models/session.model';

@Component({
  selector: 'app-dashboard',
  imports: [
    CommonModule,
    MatIconModule,
    MatCardModule,
    SessionFormComponent,
    SessionListComponent
  ],
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.css'
})
export class DashboardComponent implements OnInit, OnDestroy {
  private destroy$ = new Subject<void>();
  
  totalSessions$!: Observable<number>;
  upcomingCount$!: Observable<number>;
  pastCount$!: Observable<number>;

  constructor(private sessionService: SessionService) {}

  ngOnInit(): void {
    const sessions$ = this.sessionService.getSessions();
    
    this.totalSessions$ = sessions$.pipe(
      map(sessions => sessions.length),
      takeUntil(this.destroy$)
    );

    this.upcomingCount$ = sessions$.pipe(
      map(sessions => sessions.filter(s => s.presentationDate > new Date()).length),
      takeUntil(this.destroy$)
    );

    this.pastCount$ = sessions$.pipe(
      map(sessions => sessions.filter(s => s.presentationDate <= new Date()).length),
      takeUntil(this.destroy$)
    );
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }
}
