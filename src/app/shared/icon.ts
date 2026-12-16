import { Component, input } from '@angular/core';
@Component({selector:'app-icon', template: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path [attr.d]="paths[name()] || fallback"/></svg>'})
export class Icon {
  name = input.required<string>();
  fallback = "M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z";
  paths: Record<string,string> = {
    grid:'M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z',
    briefcase:'M3 7h18v14H3zM8 7V3h8v4M3 12h18M10 12v2h4v-2',
    pipeline:'M3 4h5v16H3zM10 4h5v11h-5zM17 4h4v8h-4z',
    calendar:'M3 5h18v16H3zM7 3v4M17 3v4M3 10h18M7 14h2M13 14h2M7 17h2',
    chart:'M3 3v18h18M7 17v-5M12 17V8M17 17V4',
    plus:'M12 5v14M5 12h14', download:'M12 3v12m-5-5 5 5 5-5M4 16v5h16v-5',
    search:'M10.5 3a7.5 7.5 0 1 0 0 15 7.5 7.5 0 0 0 0-15m5.5 13 5 5',
    right:'m9 5 7 7-7 7', left:'m15 5-7 7 7 7', arrow:'M5 12h14m-6-6 6 6-6 6',
    check:'m5 12 4 4L19 6', clock:'M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20m0 5v5l3 2',
    target:'M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20m0 5a5 5 0 1 0 0 10 5 5 0 0 0 0-10m0 5h.01',
    settings:'M4 6h16M4 12h16M4 18h16M8 3v6M16 9v6M10 15v6',
    edit:'m4 16-1 5 5-1L20 8l-5-5L4 16zm9-11 5 5',
    external:'M13 3h8v8M21 3 10 14M10 3H3v18h18v-7',
    spark:'M12 2l3 7 7 3-7 3-3 7-3-7-7-3 7-3z',
    menu:'M3 6h18M3 12h18M3 18h18',
    map:'m3 6 6-3 6 3 6-3v15l-6 3-6-3-6 3zM9 3v15M15 6v15'
  };
}
