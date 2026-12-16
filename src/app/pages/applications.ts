import { Component, computed, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { DatePipe } from '@angular/common';
import { ApplicationStore } from '../core/application.store';
import { STATUSES, MODES, Status, filterApplications, validUrl } from '../core/model';
import { Icon } from '../shared/icon';
import { Company } from '../shared/company';
@Component({selector:'app-applications', imports:[FormsModule, DatePipe, Icon, Company], templateUrl:'./applications.html'})
export class Applications {
  store = inject(ApplicationStore);
  search = signal(''); stage = signal(''); mode = signal('');
  statuses = STATUSES; modes = MODES;
  filtered = computed(()=>filterApplications(this.store.items(),this.search(),this.stage(),this.mode()));
  reset() {this.search.set('');this.stage.set('');this.mode.set('');}
  change(id: string, status: Status) {this.store.move(id,status);}
  validUrl = validUrl;
}
