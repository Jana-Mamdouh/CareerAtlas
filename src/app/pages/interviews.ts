import { Component, computed, inject, signal } from '@angular/core';
import { DatePipe } from '@angular/common';
import { ApplicationStore } from '../core/application.store';
import { dateKey } from '../core/model';
import { Icon } from '../shared/icon';
import { Company } from '../shared/company';
@Component({selector:'app-interviews', imports:[DatePipe, Icon, Company], templateUrl:'./interviews.html'})
export class Interviews {
  store = inject(ApplicationStore);
  month = signal(new Date(new Date().getFullYear(),new Date().getMonth(),1));
  selected = signal(dateKey());
  today = dateKey();
  all = computed(()=>this.store.items().filter(a=>a.status==='Interview' && a.interview).sort((a,b)=>a.interview.localeCompare(b.interview)));
  unscheduled = computed(()=>this.store.items().filter(a=>a.status==='Interview' && !a.interview));
  dayItems = computed(()=>this.all().filter(a=>a.interview.slice(0,10)===this.selected()));
  cells = computed(()=>{
    const m=this.month(); const first=new Date(m.getFullYear(),m.getMonth(),1);
    const offset=(first.getDay()+6)%7;
    return Array.from({length:42},(_,i)=>{
      const d=new Date(m.getFullYear(),m.getMonth(),1-offset+i); const key=dateKey(d);
      return {key, day:d.getDate(), current:d.getMonth()===m.getMonth(),count:this.all().filter(a=>a.interview.slice(0,10)===key).length};
    });
  });
  go(step:number){const m=this.month();this.month.set(new Date(m.getFullYear(),m.getMonth()+step,1));}
  select(key:string){this.selected.set(key);}
  reset(){const d=new Date();this.month.set(new Date(d.getFullYear(),d.getMonth(),1));this.selected.set(dateKey(d));}
}
