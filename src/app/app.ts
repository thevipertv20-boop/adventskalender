import { Component, ElementRef, effect, signal, viewChild } from '@angular/core';

interface Snowflake {
  left: number; // Position von links in %
  size: number; // Durchmesser in px
  duration: number; // Fallzeit in s
  delay: number; // Startverzögerung in s (negativ = schon unterwegs)
  drift: number; // seitliches Abdriften in px
  opacity: number;
}

// Kleiner Zufallsgenerator mit festem Startwert:
// Die Flocken liegen bei jedem Laden an denselben Stellen.
function createRandom(seed: number): () => number {
  return () => {
    seed = (seed * 9301 + 49297) % 233280;
    return seed / 233280;
  };
}

function createSnowflakes(count: number): Snowflake[] {
  const random = createRandom(24);
  return Array.from({ length: count }, (_, i) => {
    // Jede 10. Flocke darf in die Mitte, alle anderen bleiben am Rand
    let left: number;
    if (i % 10 === 9) {
      left = 20 + random() * 60;
    } else if (i % 2 === 0) {
      left = random() * 18; // linker Rand
    } else {
      left = 82 + random() * 18; // rechter Rand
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
  host: {
    // Escape schließt die große Bildansicht
    '(document:keydown.escape)': 'closeLightbox()',
  },
})
export class App {
  // Türchen 1 bis 24
  protected readonly doors = Array.from({ length: 24 }, (_, i) => i + 1);

  // Schneeflocken für den Hintergrund
  protected readonly snowflakes = createSnowflakes(40);

  // Nummern der bereits geöffneten Türchen
  protected readonly openedDoors = signal<number[]>([]);

  protected isOpen(door: number): boolean {
    return this.openedDoors().includes(door);
  }

  // Türchen, dessen Bild gerade groß angezeigt wird (null = keins)
  protected readonly lightboxDoor = signal<number | null>(null);

  // X-Button der großen Ansicht, damit er beim Öffnen den Fokus bekommt
  private readonly closeButton = viewChild<ElementRef<HTMLButtonElement>>('closeButton');

  // Element, das vor dem Öffnen den Fokus hatte (das angeklickte Türchen)
  private lastFocused: HTMLElement | null = null;

  constructor() {
    effect(() => {
      this.closeButton()?.nativeElement.focus();
    });
  }

  protected openDoor(door: number): void {
    if (!this.isOpen(door)) {
      // 1. Klick: Türchen öffnen
      this.openedDoors.update((list) => [...list, door]);
    } else {
      // weiterer Klick auf das Bild: große Ansicht
      this.lastFocused = document.activeElement as HTMLElement | null;
      this.lightboxDoor.set(door);
    }
  }

  protected closeLightbox(): void {
    if (this.lightboxDoor() === null) {
      return;
    }
    this.lightboxDoor.set(null);
    this.lastFocused?.focus();
    this.lastFocused = null;
  }

  protected imageFor(door: number): string {
    return `bilder/tuer-${door}.webp`;
  }
}
