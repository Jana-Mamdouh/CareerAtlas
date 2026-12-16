import { Component, input } from '@angular/core';
import { Status } from '../core/model';
@Component({selector:'app-stage', template: '<span class="stage" [attr.data-stage]="status()"><i></i>{{status()}}</span>'})
export class Stage { status = input.required<Status>(); }
