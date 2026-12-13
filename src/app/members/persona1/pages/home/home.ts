import { ChangeDetectionStrategy, Component } from '@angular/core';

@Component({
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [],
  selector: 'app-persona1-home',
  styleUrl: './home.scss',
  templateUrl: './home.html',
})
export class Home {}
