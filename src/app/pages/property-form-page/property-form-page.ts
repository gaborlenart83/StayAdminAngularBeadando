import { ChangeDetectorRef, Component, OnInit, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { EPropertyCategory, PropertyPayload } from '../../models/stay-admin.model';
import { ApiService } from '../../services/api.service';

@Component({
  selector: 'app-property-form-page',
  imports: [ReactiveFormsModule, RouterLink],
  templateUrl: './property-form-page.html',
  styleUrl: './property-form-page.scss',
})
export class PropertyFormPage implements OnInit {
  private readonly fb = inject(FormBuilder);
  private readonly api = inject(ApiService);
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  private readonly cdr = inject(ChangeDetectorRef);

  public isEditMode = false;
  public propertyId: string | null = null;
  public loading = false;
  public saving = false;
  public errorMessage = '';
  public imageError = false;

  public readonly categories = [
    { value: EPropertyCategory.Hotel, label: 'Hotel' },
    { value: EPropertyCategory.Pension, label: 'Panzió' },
    { value: EPropertyCategory.Apartment, label: 'Apartman' },
    { value: EPropertyCategory.Guesthouse, label: 'Vendégház' },
  ];

  // Reaktív űrlap definíciója validátorokkal
  public propertyForm = this.fb.nonNullable.group({
    name: ['', Validators.required],
    location: ['', Validators.required],
    address: ['', Validators.required],
    category: ['' as EPropertyCategory, Validators.required],
    description: [''],
    imageUrl: [''],
    roomPrices: this.fb.nonNullable.group({
      Standard: [0, [Validators.required, Validators.min(0)]],
      Superior: [0, [Validators.required, Validators.min(0)]],
      Family: [0, [Validators.required, Validators.min(0)]],
    }),
  });

  public ngOnInit(): void {
    // Kiolvassuk az URL-ből az :id paramétert (ha szerkesztési módban vagyunk)
    this.propertyId = this.route.snapshot.paramMap.get('id');

    if (this.propertyId) {
      this.isEditMode = true;
      this.loading = true;

      this.api.getPropertyById(this.propertyId).subscribe({
        next: (prop) => {
          this.propertyForm.patchValue({
            name: prop.name,
            location: prop.location,
            address: prop.address,
            category: prop.category,
            description: prop.description || '',
            imageUrl: prop.imageUrl || '',
            roomPrices: {
              Standard: prop.roomPrices.Standard,
              Superior: prop.roomPrices.Superior,
              Family: prop.roomPrices.Family,
            },
          });
          this.loading = false;
          this.cdr.markForCheck();
        },
        error: () => {
          this.loading = false;
          this.errorMessage = 'A keresett szálláshely nem található.';
          this.cdr.markForCheck();
        },
      });
    }
  }

  public onSubmit(): void {
    if (this.propertyForm.invalid) {
      this.propertyForm.markAllAsTouched();
      return;
    }

    const raw = this.propertyForm.getRawValue();
    const payload: PropertyPayload = {
      name: raw.name.trim(),
      location: raw.location.trim(),
      address: raw.address.trim(),
      category: raw.category,
      description: raw.description.trim(),
      imageUrl: raw.imageUrl.trim(),
      roomPrices: {
        Standard: Number(raw.roomPrices.Standard),
        Superior: Number(raw.roomPrices.Superior),
        Family: Number(raw.roomPrices.Family),
      },
    };

    if (!payload.name || !payload.location || !payload.address) {
      this.errorMessage = 'A kötelező szöveges mezők nem állhatnak csak szóközökből!';
      return;
    }

    this.saving = true;
    this.errorMessage = '';

    const request$ =
      this.isEditMode && this.propertyId
        ? this.api.updateProperty(this.propertyId, payload)
        : this.api.createProperty(payload);

    request$.subscribe({
      next: () => {
        this.router.navigate(['/properties']);
      },
      error: (err) => {
        this.saving = false;
        this.errorMessage =
          err.error?.message || 'Hiba történt a mentés során. Ellenőrizd a megadott adatokat!';
        this.cdr.markForCheck();
      },
    });
  }
}