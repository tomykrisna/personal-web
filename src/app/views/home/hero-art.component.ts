import {ChangeDetectionStrategy, Component} from '@angular/core';

@Component({
  selector: 'app-hero-art',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <svg viewBox="80 90 640 690" aria-hidden="true">
      <defs>
        <linearGradient id="portrait-gold" x2="30%" y2="100%">
          <stop stop-color="#ffce61"/>
          <stop offset=".55" stop-color="#ffae00"/>
          <stop offset="1" stop-color="#cb7800"/>
        </linearGradient>
        <!-- Silhouette traced in the original 800 x 800 photo coordinates. -->
        <clipPath id="tomy-cutout">
          <path d="M274 306 C261 247 267 213 302 187 Q322 119 391 112 Q414 110 444 124
                   Q466 128 488 160 Q542 211 522 303 C545 299 547 326 526 350
                   Q518 364 506 352 Q502 401 474 435 L479 471 Q505 477 513 494
                   L568 517 Q653 524 694 589 L800 800 H0 L89 551 Q119 514 164 506
                   L256 479 L314 470 L310 432 Q289 408 284 360 Q271 361 264 346
                   Q248 310 274 306Z"/>
        </clipPath>
        <clipPath id="portrait-frame">
          <circle cx="400" cy="460" r="320"/>
          <rect x="260" y="90" width="280" height="200"/>
        </clipPath>
      </defs>
      <circle cx="400" cy="460" r="320" fill="url(#portrait-gold)"/>
      <g clip-path="url(#portrait-frame)">
        <image href="assets/img/all-images/profile/tomy.jpeg" width="800" height="800"
               transform="translate(-40 -11) scale(1.1)" clip-path="url(#tomy-cutout)"/>
      </g>
      <path fill="currentColor" d="M639 97 Q643 148 689 151 Q643 155 639 206 Q635 155 589 151 Q635 148 639 97Z"/>
      <path fill="var(--accent)" d="M691 177 Q693 201 715 203 Q693 205 691 229 Q689 205 667 203 Q689 201 691 177Z"/>
    </svg>`,
  styles: `
    :host, svg { display: block; width: 100%; }
    image { filter: grayscale(1) contrast(1.08); }
  `
})
export class HeroArtComponent {}
