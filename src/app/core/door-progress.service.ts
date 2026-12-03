import { Injectable, computed, signal } from '@angular/core';
import { DOOR_COUNT } from '../calendar.config';

const STORAGE_KEY = 'adventskalender-entdeckt';
const LEGACY_STORAGE_KEY = 'adventskalender-geoeffnet';

@Injectable({ providedIn: 'root' })
export class DoorProgressService {
  private readonly discovered = signal<number[]>(this.load());

  readonly discoveredDoors = this.discovered.asReadonly();
  readonly count = computed(() => this.discovered().length);

  constructor() {
    this.save();
  }

  isDiscovered(door: number): boolean {
    return this.discovered().includes(door);
  }

  discover(door: number): boolean {
    if (this.isDiscovered(door)) {
      return false;
    }
    this.discovered.update((doors) => [...doors, door]);
    this.save();
    return true;
  }

  private load(): number[] {
    try {
      const raw =
        localStorage.getItem(STORAGE_KEY) ?? localStorage.getItem(LEGACY_STORAGE_KEY) ?? '[]';
      const saved: unknown = JSON.parse(raw);
      if (!Array.isArray(saved)) {
        return [];
      }
      const valid = saved.filter(
        (n): n is number => Number.isInteger(n) && n >= 1 && n <= DOOR_COUNT,
      );
      return [...new Set(valid)];
    } catch {
      return [];
    }
  }

  private save(): void {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(this.discovered()));
      localStorage.removeItem(LEGACY_STORAGE_KEY);
    } catch {
      return;
    }
  }
}
