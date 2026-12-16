import { Component, computed, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ApplicationStore } from '../core/application.store';
import { STATUSES, Status } from '../core/model';
import { Icon } from '../shared/icon';
import { Company } from '../shared/company';
import { DatePipe } from '@angular/common';
@Component({selector:'app-pipeline', imports:[FormsModule, Icon, Company, DatePipe], templateUrl:'./pipeline.html'})
export class Pipeline {
  store = inject(ApplicationStore);
  statuses = STATUSES;
  dragId = signal(''); hover = signal<Status|null>(null);
  columns = computed(()=>STATUSES.map(status=>({status,items:this.store.items().filter(a=>a.status===status).sort((a,b)=>b.date.localeCompare(a.date))})));
  start(e: DragEvent,id:string) { this.dragId.set(id); e.dataTransfer?.setData('text/plain',id); if(e.dataTransfer) e.dataTransfer.effectAllowed='move'; }
  over(e:DragEvent,status:Status){ e.preventDefault();this.hover.set(status);if(e.dataTransfer)e.dataTransfer.dropEffect='move';}
  drop(e:DragEvent,status:Status){e.preventDefault();this.store.move(this.dragId() || e.dataTransfer?.getData('text/plain') || '',status);this.end();}
  end(){this.dragId.set('');this.hover.set(null);}
}
