import { Component, inject, signal } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { DatePipe } from '@angular/common';
import { ApplicationStore } from './core/application.store';
import { Editor } from './shared/editor';
import { Icon } from './shared/icon';

@Component({ selector:'app-root', imports:[RouterOutlet, RouterLink, RouterLinkActive, DatePipe, Editor, Icon], templateUrl:'./app.html' })
export class App {
  readonly store = inject(ApplicationStore);
  readonly today = new Date();
  menu = signal(false);
  settings = signal(false);
  readonly nav = [
    {label:'Overview', path:'/', icon:'grid'},
    {label:'Applications', path:'/applications', icon:'briefcase'},
    {label:'Pipeline', path:'/pipeline', icon:'pipeline'},
    {label:'Interviews', path:'/interviews', icon:'calendar'},
    {label:'Insights', path:'/insights', icon:'chart'}
  ];
  clear() { if(confirm('Clear all applications? This cannot be undone.')) {this.store.clear(); this.settings.set(false);} }
  reset() { if(confirm('Replace all applications with sample data?')) {this.store.reset(); this.settings.set(false);} }
}
