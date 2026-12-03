import { Component, computed, effect, signal } from '@angular/core';

interface Snowflake {
  left: number;
  size: number;
  duration: number;
  delay: number;
  drift: number;
  opacity: number;
}

function createRandom(seed: number): () => number {
  return () => {
    seed = (seed * 9301 + 49297) % 233280;
    return seed / 233280;
  };
}

const STORAGE_KEY = 'adventskalender-entdeckt';
const OLD_STORAGE_KEY = 'adventskalender-geoeffnet';

function loadDiscoveredDoors(): number[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY) ?? localStorage.getItem(OLD_STORAGE_KEY) ?? '[]';
    const saved = JSON.parse(raw);
    if (!Array.isArray(saved)) {
      return [];
    }
    const valid = saved.filter((n) => Number.isInteger(n) && n >= 1 && n <= 24);
    return [...new Set<number>(valid)];
  } catch {
    return [];
  }
}

function saveDiscoveredDoors(doors: number[]): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(doors));
    localStorage.removeItem(OLD_STORAGE_KEY);
  } catch {
  }
}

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

function createSnowflakes(count: number): Snowflake[] {
  const random = createRandom(24);
  return Array.from({ length: count }, (_, i) => {
    let left: number;
    if (i % 10 === 9) {
      left = 20 + random() * 60;
    } else if (i % 2 === 0) {
      left = random() * 18;
    } else {
      left = 82 + random() * 18;
    }

    const duration = 10 + random() * 10;
    return {
      left,
      size: 3 + random() * 5,
      duration,
      delay: -random() * duration,
      drift: -30 + random() * 60,
      opacity: 0.5 + random() * 0.4,
    };
  });
}

@Component({
  imports: [],
  selector: 'app-root',
  styleUrls: ['./app.css', './app.scss'],
  templateUrl: './app.html',
})
export class App {
  protected readonly doors = Array.from({ length: 24 }, (_, i) => i + 1);

  protected readonly snowflakes = createSnowflakes(40);

  protected readonly openedDoors = signal<number[]>([]);

  protected readonly discoveredDoors = signal<number[]>(loadDiscoveredDoors());

  protected readonly discoveredCount = computed(() => this.discoveredDoors().length);

  protected readonly showStars = signal(false);
  protected readonly stars = STARS;

  protected isOpen(door: number): boolean {
    return this.openedDoors().includes(door);
  }

  constructor() {
    effect(() => {
      saveDiscoveredDoors(this.discoveredDoors());
    });
  }

  protected toggleDoor(door: number): void {
    if (this.isOpen(door)) {
      this.openedDoors.update((list) => list.filter((n) => n !== door));
      if (door === 24) {
        this.showStars.set(false);
      }
      return;
    }

    this.openedDoors.update((list) => [...list, door]);

    if (!this.discoveredDoors().includes(door)) {
      this.discoveredDoors.update((list) => [...list, door]);

      if (door === 24) {
        this.showStars.set(true);
        setTimeout(() => this.showStars.set(false), 1800);
      }
    }
  }

  protected imageFor(door: number): string {
    return `bilder/tuer-${door}.webp`;
  }
}
