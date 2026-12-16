import { Component, computed, inject } from '@angular/core';
import { DatePipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { ApplicationStore } from '../core/application.store';
import { weeklyActivity } from '../core/model';
import { Icon } from '../shared/icon';
import { Company } from '../shared/company';
import { Stage } from '../shared/stage';
@Component({selector:'app-overview', imports:[DatePipe, RouterLink, Icon, Company, Stage], templateUrl:'./overview.html'})
export class Overview {
  store = inject(ApplicationStore);
  items = this.store.items;
  stats = computed(() => [
    {label:'Total applications', value:this.items().length, icon:'briefcase', color:'blue', hint:'All tracked opportunities'},
    {label:'In progress', value:this.items().filter(a => a.status === 'Applied' || a.status === 'Interview').length, icon:'target', color:'purple', hint:'Applied or interviewing'},
    {label:'Interviews', value:this.items().filter(a => a.status === 'Interview').length, icon:'calendar', color:'orange', hint:this.store.scheduled().length + ' upcoming'},
    {label:'Offers received', value:this.items().filter(a => a.status === 'Offer').length, icon:'check', color:'green', hint:'Current offer stage'}
  ]);
  weeks = computed(() => weeklyActivity(this.items()));
  max = computed(() => Math.max(1, ...this.weeks().map(w => w.count)));
  recent = computed(() => [...this.items()].sort((a,b)=>b.date.localeCompare(a.date)).slice(0,5));
  pct(n: number) { return this.items().length ? 100*n/this.items().length : 0; }
}
