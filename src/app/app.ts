import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  computed,
  inject,
  signal,
} from '@angular/core';
import { AdventDoor } from './components/advent-door/advent-door';
import { SnowBlanket } from './components/snow-blanket/snow-blanket';
import { Snowfall } from './components/snowfall/snowfall';
import { DOOR_COUNT, doorImage } from './calendar.config';
import { DoorProgressService } from './core/door-progress.service';

const CELEBRATION_MS = 1800;

@Component({
  selector: 'app-root',
  imports: [AdventDoor, Snowfall, SnowBlanket],
  templateUrl: './app.html',
  styleUrls: ['./app.css', './app.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class App {
  private readonly progress = inject(DoorProgressService);

  protected readonly total = DOOR_COUNT;
  protected readonly doors = Array.from({ length: DOOR_COUNT }, (_, i) => i + 1);
  protected readonly doorImage = doorImage;

  protected readonly discoveredCount = this.progress.count;
  protected readonly progressPercent = computed(() => (this.discoveredCount() / DOOR_COUNT) * 100);

  private readonly openedDoors = signal<number[]>([]);
  protected readonly celebratingDoor = signal<number | null>(null);
  private celebrationTimer: ReturnType<typeof setTimeout> | undefined;

  constructor() {
    inject(DestroyRef).onDestroy(() => clearTimeout(this.celebrationTimer));
  }

  protected isOpen(door: number): boolean {
    return this.openedDoors().includes(door);
  }

  protected isDiscovered(door: number): boolean {
    return this.progress.isDiscovered(door);
  }

  protected toggleDoor(door: number): void {
    if (this.isOpen(door)) {
      this.openedDoors.update((doors) => doors.filter((n) => n !== door));
      if (this.celebratingDoor() === door) {
        this.endCelebration();
      }
      return;
    }

    this.openedDoors.update((doors) => [...doors, door]);

    const firstTime = this.progress.discover(door);
    if (firstTime && door === DOOR_COUNT) {
      this.celebrate(door);
    }
  }

  private celebrate(door: number): void {
    clearTimeout(this.celebrationTimer);
    this.celebratingDoor.set(door);
    this.celebrationTimer = setTimeout(() => this.celebratingDoor.set(null), CELEBRATION_MS);
  }

  private endCelebration(): void {
    clearTimeout(this.celebrationTimer);
    this.celebratingDoor.set(null);
  }
}
