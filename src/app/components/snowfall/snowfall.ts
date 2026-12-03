import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';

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
      size: 3.5 + random() * 5,
      duration,
      delay: -random() * duration,
      drift: -30 + random() * 60,
      opacity: 0.75 + random() * 0.25,
    };
  });
}

@Component({
  selector: 'app-snowfall',
  templateUrl: './snowfall.html',
  styleUrl: './snowfall.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    class: 'snow',
    'aria-hidden': 'true',
  },
})
export class Snowfall {
  readonly count = input(40);

  protected readonly flakes = computed(() => createSnowflakes(this.count()));
}
