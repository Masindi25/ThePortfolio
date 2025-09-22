import { Component, inject, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { ViewportScroller } from '@angular/common';

@Component({
  selector: 'app-section-redirect',
  standalone: true,
  template: ''
})
export class SectionRedirectComponent implements OnInit {
  private route = inject(ActivatedRoute);
  private router = inject(Router);
  private scroller = inject(ViewportScroller);

  ngOnInit(): void {
    const fragment = this.route.snapshot.data['fragment'] as string | undefined;

    // Navigate to root without adding to history, then scroll to the section
    this.router.navigateByUrl('/', { replaceUrl: false }).then(() => {
      // wait next tick to let DOM paint
      setTimeout(() => {
        if (fragment) {
          this.scroller.scrollToAnchor(fragment);
        }
      }, 0);
    });
  }
}
