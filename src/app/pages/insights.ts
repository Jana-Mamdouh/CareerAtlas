import { Component, computed, inject } from '@angular/core';
import { ApplicationStore } from '../core/application.store';
import { SOURCES, MODES, weeklyActivity } from '../core/model';
import { DatePipe } from '@angular/common';
import { Stage } from '../shared/stage';
import { Icon } from '../shared/icon';
@Component({selector:'app-insights', imports:[DatePipe,Stage,Icon], templateUrl:'./insights.html'})
export class Insights {
  store=inject(ApplicationStore);
  total=computed(()=>this.store.items().length);
  source=computed(()=>SOURCES.map(name=>({name,count:this.store.items().filter(a=>a.source===name).length})));
  modes=computed(()=>MODES.map(name=>({name,count:this.store.items().filter(a=>a.mode===name).length})));
  weeks=computed(()=>weeklyActivity(this.store.items()));
  max=computed(()=>Math.max(1,...this.weeks().map(w=>w.count)));
  percent(n:number){return this.total()?Math.round(n/this.total()*100):0;}
}
