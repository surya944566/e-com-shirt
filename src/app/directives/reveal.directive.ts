import {
  AfterViewInit,
  Directive,
  ElementRef,
  Input,
  inject,
} from '@angular/core';

@Directive({
  selector: '[data-reveal]',
  standalone: false,
})
export class RevealDirective implements AfterViewInit {
  @Input('data-reveal') animation = 'fade-up';
  @Input() delay = 0;
  @Input() duration = 900;

  private readonly el = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
  private observer?: IntersectionObserver;
  private scrollHandler?: () => void;

  ngAfterViewInit(): void {
    const { el } = this;
    el.style.setProperty('--reveal-delay', `${this.delay}ms`);
    el.style.transitionDuration = `${this.duration}ms`;

    const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;
    if (reduced || typeof IntersectionObserver === 'undefined') {
      this.reveal();
      return;
    }

    this.observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry.isIntersecting) return;
        this.reveal();
      },
      { threshold: 0.08, rootMargin: '0px 0px -6% 0px' }
    );
    this.observer.observe(el);

    // Fallback so elements are never missed (e.g. fast programmatic jumps).
    this.scrollHandler = () => this.checkInView();
    window.addEventListener('scroll', this.scrollHandler, { passive: true });
    window.addEventListener('resize', this.scrollHandler, { passive: true });
  }

  private checkInView(): void {
    const vh = window.innerHeight || document.documentElement.clientHeight;
    const rect = this.el.getBoundingClientRect();
    if (rect.top < vh * 0.94 && rect.bottom > 0) this.reveal();
  }

  private reveal(): void {
    this.el.classList.add('is-revealed');
    this.observer?.disconnect();
    this.observer = undefined;
    if (this.scrollHandler) {
      window.removeEventListener('scroll', this.scrollHandler);
      window.removeEventListener('resize', this.scrollHandler);
      this.scrollHandler = undefined;
    }
  }
}
