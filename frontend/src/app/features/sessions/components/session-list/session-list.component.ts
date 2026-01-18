import { Component, OnInit, OnDestroy, AfterViewInit, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonToggleModule } from '@angular/material/button-toggle';
import { MatDividerModule } from '@angular/material/divider';
import { MatTableModule, MatTableDataSource } from '@angular/material/table';
import { MatSortModule, MatSort } from '@angular/material/sort';
import { MatPaginatorModule, MatPaginator } from '@angular/material/paginator';
import { Observable, Subject, combineLatest } from 'rxjs';
import { map, takeUntil, startWith } from 'rxjs/operators';
import { Session } from '../../models/session.model';
import { SessionService } from '../../services/session.service';

@Component({
  selector: 'app-session-list',
  imports: [
    CommonModule,
    FormsModule,
    MatCardModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatIconModule,
    MatButtonToggleModule,
    MatDividerModule,
    MatTableModule,
    MatSortModule,
    MatPaginatorModule
  ],
  templateUrl: './session-list.component.html',
  styleUrl: './session-list.component.css'
})
export class SessionListComponent implements OnInit, OnDestroy, AfterViewInit {
  @ViewChild(MatSort) sort!: MatSort;
  @ViewChild(MatPaginator) paginator!: MatPaginator;

  sessions$: Observable<Session[]>;

  searchTerm = '';
  filterBy: 'all' | 'presenter' | 'topic' | 'date' = 'all';

  displayedColumns: string[] = ['topic', 'presenterName', 'email', 'presentationDate', 'status', 'actions'];
  dataSource = new MatTableDataSource<Session>();

  constructor(private sessionService: SessionService) {
    this.sessions$ = this.sessionService.getSessions();
  }

  ngOnInit(): void {
    this.sessions$.subscribe(sessions => {
      this.dataSource.data = sessions;
    });

    this.setFilterPredicate();
  }

  ngAfterViewInit(): void {
    this.dataSource.sort = this.sort;
    this.dataSource.paginator = this.paginator;
  }

  ngOnDestroy(): void {
  }

  onSearchChange(event: Event): void {
    const value = (event.target as HTMLInputElement).value;
    this.searchTerm = value;
    this.dataSource.filter = value;
  }

  onFilterChange(filter: 'all' | 'presenter' | 'topic' | 'date'): void {
    this.filterBy = filter;
    this.setFilterPredicate();
    this.dataSource.filter = this.searchTerm; // Reapply filter with new predicate
  }

  private setFilterPredicate(): void {
    this.dataSource.filterPredicate = (session: Session, filter: string) => {
      const term = filter.toLowerCase();
      switch (this.filterBy) {
        case 'presenter':
          return session.presenterName.toLowerCase().includes(term);
        case 'topic':
          return session.topic.toLowerCase().includes(term);
        case 'date':
          return session.presentationDate.toLocaleDateString().toLowerCase().includes(term);
        case 'all':
        default:
          return session.presenterName.toLowerCase().includes(term) ||
                 session.topic.toLowerCase().includes(term) ||
                 session.description.toLowerCase().includes(term) ||
                 session.presentationDate.toLocaleDateString().toLowerCase().includes(term);
      }
    };
  }

  formatDate(date: Date): string {
    return date.toLocaleDateString('en-US', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  }

  isUpcoming(date: Date): boolean {
    return date > new Date();
  }
}
