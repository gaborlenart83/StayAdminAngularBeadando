import { ChangeDetectorRef, Component, OnInit, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { EPropertyCategory, IPropertyListItem } from '../../models/stay-admin.model';
import { ApiService } from '../../services/api.service';

@Component({
  selector: 'app-properties-page',
  imports: [FormsModule, RouterLink],
  templateUrl: './properties-page.html',
  styleUrl: './properties-page.scss',
})
export class PropertiesPage implements OnInit {
  private readonly api = inject(ApiService);
  private readonly cdr = inject(ChangeDetectorRef);

  public properties: IPropertyListItem[] = [];
  public searchName = '';
  public selectedCategory = '';
  public loading = true;
  public errorMessage = '';

  // Legördülő menühöz a kategóriák (érték: angol enum az API-nak, felirat: magyar)
  public readonly categories = [
    { value: EPropertyCategory.Hotel, label: 'Hotel' },
    { value: EPropertyCategory.Pension, label: 'Panzió' },
    { value: EPropertyCategory.Apartment, label: 'Apartman' },
    { value: EPropertyCategory.Guesthouse, label: 'Vendégház' },
  ];

  public ngOnInit(): void {
    this.loadProperties();
  }

  public loadProperties(): void {
    this.loading = true;
    this.errorMessage = '';

    this.api.getProperties(this.searchName, this.selectedCategory).subscribe({
      next: (data) => {
        this.properties = data;
        this.loading = false;
        this.cdr.markForCheck();
      },
      error: () => {
        this.loading = false;
        this.errorMessage = 'Nem sikerült betölteni a szálláshelyeket.';
        this.cdr.markForCheck();
      },
    });
  }

  public getCategoryLabel(category: EPropertyCategory): string {
    return this.categories.find((c) => c.value === category)?.label || category;
  }

  public onDelete(property: IPropertyListItem): void {
    const confirmed = confirm(
      `Biztosan törölni szeretnéd a(z) "${property.name}" szálláshelyet és a hozzá tartozó összes foglalást?`
    );

    if (!confirmed) {
      return;
    }

    this.api.deleteProperty(property.id).subscribe({
      next: () => {
        this.loadProperties();
      },
      error: () => {
        this.errorMessage = 'Hiba történt a szálláshely törlésekor.';
        this.cdr.markForCheck();
      },
    });
  }
}