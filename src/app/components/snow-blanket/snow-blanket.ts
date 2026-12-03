import { ChangeDetectionStrategy, Component } from '@angular/core';

@Component({
  selector: 'app-snow-blanket',
  templateUrl: './snow-blanket.html',
  styleUrl: './snow-blanket.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    class: 'snow-blanket',
    'aria-hidden': 'true',
  },
})
export class SnowBlanket {}
