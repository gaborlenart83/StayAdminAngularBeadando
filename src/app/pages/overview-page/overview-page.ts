import { DatePipe } from '@angular/common';
import { ChangeDetectorRef, Component, OnInit, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { StatCard } from '../../components/stat-card/stat-card';
import { IOverview, IPropertyListItem } from '../../models/stay-admin.model';
import { ApiService } from '../../services/api.service';

@Component({
  selector: 'app-overview-page',
  imports: [FormsModule, DatePipe, StatCard],
  templateUrl: './overview-page.html',
  styleUrl: './overview-page.scss',
})
export class OverviewPage implements OnInit {
  private readonly api = inject(ApiService);
  private readonly cdr = inject(ChangeDetectorRef);

  public properties: IPropertyListItem[] = [];
  public selectedPropertyId = '';
  public overview: IOverview | null = null;
  public loadingProperties = true;
  public loadingOverview = false;
  public errorMessage = '';

  public ngOnInit(): void {
    this.loadProperties();
  }

  private loadProperties(): void {
    this.loadingProperties = true;
    this.errorMessage = '';

    this.api.getProperties().subscribe({
      next: (list) => {
        this.properties = list;
        this.loadingProperties = false;

        if (list.length > 0) {
          this.selectedPropertyId = list[0].id;
          this.loadOverview();
        } else {
          this.cdr.markForCheck();
        }
      },
      error: () => {
        this.loadingProperties = false;
        this.errorMessage = 'Nem sikerült betölteni a szálláshelyek listáját.';
        this.cdr.markForCheck();
      },
    });
  }

  public loadOverview(): void {
    if (!this.selectedPropertyId) {
      this.overview = null;
      return;
    }

    this.loadingOverview = true;
    this.errorMessage = '';

    this.api.getPropertyOverview(this.selectedPropertyId).subscribe({
      next: (data) => {
        this.overview = data;
        this.loadingOverview = false;
        this.cdr.markForCheck();
      },
      error: () => {
        this.loadingOverview = false;
        this.errorMessage = 'Nem sikerült betölteni a kiválasztott szálláshely áttekintését.';
        this.cdr.markForCheck();
      },
    });
  }
}