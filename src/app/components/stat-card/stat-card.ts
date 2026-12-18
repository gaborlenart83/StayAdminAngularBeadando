import { Component, EventEmitter, Input, Output } from '@angular/core';

@Component({
  selector: 'app-stat-card',
  imports: [],
  templateUrl: './stat-card.html',
  styleUrl: './stat-card.scss',
})
export class StatCard {
  @Input({ required: true }) public title!: string;
  @Input({ required: true }) public value: number = 0;
  @Input() public active = false;
  @Input() public clickable = false;

  @Output() public selected = new EventEmitter<void>();

  public onCardClick(): void {
    if (this.clickable) {
      this.selected.emit();
    }
  }
}