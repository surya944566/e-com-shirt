import { Component } from '@angular/core';

@Component({
  selector: 'app-lookbook',
  standalone: false,
  templateUrl: './lookbook.html',
  styleUrl: './lookbook.css',
})
export class Lookbook {
  readonly images = [
    { src: 'https://images.unsplash.com/photo-1490114538077-0a7f8cb49891?w=600&q=80&auto=format&fit=crop', alt: 'Man in a tailored suit' },
    { src: 'https://images.unsplash.com/photo-1544022613-e87ca75a784a?w=600&q=80&auto=format&fit=crop', alt: 'Men fashion editorial look' },
    { src: 'https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?w=600&q=80&auto=format&fit=crop', alt: 'Casual shirt styling' },
    { src: 'https://images.unsplash.com/photo-1617137968427-85924c800a22?w=600&q=80&auto=format&fit=crop', alt: 'Relaxed shirt on model' },
    { src: 'https://images.unsplash.com/photo-1489987707025-afc232f7ea0f?w=600&q=80&auto=format&fit=crop', alt: 'Elevated everyday fashion' },
    { src: 'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=600&q=80&auto=format&fit=crop', alt: 'Editorial fashion detail' },
  ];
}
