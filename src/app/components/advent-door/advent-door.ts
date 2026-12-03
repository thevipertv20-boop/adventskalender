import { ChangeDetectionStrategy, Component, computed, input, output } from '@angular/core';

const STARS = [
  { x: -12, y: 10, delay: 0 },
  { x: 50, y: -16, delay: 0.15 },
  { x: 108, y: 6, delay: 0.3 },
  { x: 112, y: 70, delay: 0.1 },
  { x: 70, y: 110, delay: 0.25 },
  { x: 6, y: 104, delay: 0.4 },
  { x: -16, y: 60, delay: 0.2 },
  { x: 92, y: -12, delay: 0.35 },
];

@Component({
  selector: 'app-advent-door',
  templateUrl: './advent-door.html',
  styleUrl: './advent-door.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AdventDoor {
  readonly number = input.required<number>();
  readonly image = input.required<string>();
  readonly open = input(false);
  readonly discovered = input(false);
  readonly celebrate = input(false);

  readonly toggled = output<void>();

  protected readonly stars = STARS;

  protected readonly label = computed(() => {
    const door = this.number();
    if (this.open()) {
      return `Türchen ${door} schließen`;
    }
    return this.discovered() ? `Türchen ${door} öffnen, schon entdeckt` : `Türchen ${door} öffnen`;
  });
}
