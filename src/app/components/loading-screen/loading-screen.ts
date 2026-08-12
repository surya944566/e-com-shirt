import { Component, EventEmitter, OnInit, Output } from '@angular/core';

@Component({
  selector: 'app-loading-screen',
  standalone: false,
  templateUrl: './loading-screen.html',
  styleUrl: './loading-screen.css',
})
export class LoadingScreen implements OnInit {
  @Output() done = new EventEmitter<void>();

  hidden = false;

  ngOnInit(): void {
    setTimeout(() => {
      this.hidden = true;
      setTimeout(() => this.done.emit(), 550);
    }, 1250);
  }
}
