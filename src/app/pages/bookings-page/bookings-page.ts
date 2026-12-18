import { DatePipe } from '@angular/common';
import { ChangeDetectorRef, Component, OnInit, inject } from '@angular/core';
import { StatCard } from '../../components/stat-card/stat-card';
import { EBookingStatus, IBooking } from '../../models/stay-admin.model';
import { ApiService } from '../../services/api.service';

export type BookingFilter = 'ALL' | EBookingStatus;

@Component({
  selector: 'app-bookings-page',
  imports: [DatePipe, StatCard],
  templateUrl: './bookings-page.html',
  styleUrl: './bookings-page.scss',
})
export class BookingsPage implements OnInit {
  private readonly api = inject(ApiService);
  private readonly cdr = inject(ChangeDetectorRef);

  public readonly EBookingStatus = EBookingStatus;
  public bookings: IBooking[] = [];
  public statusFilter: BookingFilter = 'ALL';
  public loading = true;
  public errorMessage = '';

  public ngOnInit(): void {
    this.loadBookings();
  }

  public loadBookings(): void {
    this.loading = true;
    this.errorMessage = '';

    this.api.getBookings().subscribe({
      next: (data) => {
        this.bookings = data;
        this.loading = false;
        this.cdr.markForCheck();
      },
      error: () => {
        this.loading = false;
        this.errorMessage = 'Nem sikerült betölteni a foglalásokat.';
        this.cdr.markForCheck();
      },
    });
  }

  public setFilter(filter: BookingFilter): void {
    this.statusFilter = filter;
  }

  public get filteredBookings(): IBooking[] {
    if (this.statusFilter === 'ALL') {
      return this.bookings;
    }
    return this.bookings.filter((b) => b.status === this.statusFilter);
  }

  public get pendingCount(): number {
    return this.bookings.filter((b) => b.status === EBookingStatus.Pending).length;
  }

  public get confirmedCount(): number {
    return this.bookings.filter((b) => b.status === EBookingStatus.Confirmed).length;
  }

  public get cancelledCount(): number {
    return this.bookings.filter((b) => b.status === EBookingStatus.Cancelled).length;
  }

  public getStatusLabel(status: EBookingStatus): string {
    switch (status) {
      case EBookingStatus.Pending:
        return 'Függőben';
      case EBookingStatus.Confirmed:
        return 'Visszaigazolt';
      case EBookingStatus.Cancelled:
        return 'Lemondva';
    }
  }

  public onConfirm(booking: IBooking): void {
    const confirmed = confirm(`Biztosan visszaigazolod ${booking.guestName} foglalását?`);
    if (!confirmed) {
      return;
    }

    this.api.confirmBooking(booking.id).subscribe({
      next: () => {
        this.loadBookings();
      },
      error: () => {
        this.errorMessage = 'Hiba történt a foglalás visszaigazolásakor.';
        this.cdr.markForCheck();
      },
    });
  }

  public onCancel(booking: IBooking): void {
    const confirmed = confirm(`Biztosan lemondod ${booking.guestName} foglalását?`);
    if (!confirmed) {
      return;
    }

    this.api.cancelBooking(booking.id).subscribe({
      next: () => {
        this.loadBookings();
      },
      error: () => {
        this.errorMessage = 'Hiba történt a foglalás lemondásakor.';
        this.cdr.markForCheck();
      },
    });
  }
}