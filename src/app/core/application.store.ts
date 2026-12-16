import { Injectable, computed, signal } from '@angular/core';
import { Application, Draft, Status, counts, upcoming, seedApplications, csvText } from './model';

const KEY = 'careeratlas.applications.v1';
@Injectable({ providedIn: 'root' })
export class ApplicationStore {
  private readonly state = signal<Application[]>(this.load());
  readonly items = this.state.asReadonly();
  readonly stages = computed(() => counts(this.items()));
  readonly scheduled = computed(() => upcoming(this.items()));
  readonly storageWarning = signal(false);
  readonly notice = signal('');
  readonly editor = signal<{ item?: Application; status?: Status } | null>(null);
  private timer?: ReturnType<typeof setTimeout>;

  private load(): Application[] {
    try {
      const data = localStorage.getItem(KEY);
      if (data) {
        const parsed = JSON.parse(data);
        if (Array.isArray(parsed) && parsed.every(a => a && typeof a.id === 'string' && typeof a.company === 'string' && typeof a.role === 'string' && typeof a.date === 'string')) return parsed;
      }
    } catch { /* Fall back to demo if browser storage is unavailable. */ }
    return seedApplications();
  }
  private commit(items: Application[]) {
    this.state.set(items);
    try { localStorage.setItem(KEY, JSON.stringify(items)); this.storageWarning.set(false); }
    catch { this.storageWarning.set(true); }
  }
  notify(message: string) {
    this.notice.set(message);
    clearTimeout(this.timer);
    this.timer = setTimeout(() => this.notice.set(''), 3500);
  }
  open(item?: Application, status?: Status) { this.editor.set({ item, status }); }
  close() { this.editor.set(null); }
  save(draft: Draft, id?: string) {
    if (id) this.commit(this.items().map(a => a.id === id ? { ...draft, id } : a));
    else this.commit([...this.items(), { ...draft, id: globalThis.crypto?.randomUUID?.() ?? Date.now().toString() }]);
    this.close();
    this.notify(id ? 'Application updated' : 'Application added');
  }
  move(id: string, status: Status) {
    const item = this.items().find(a => a.id === id);
    if (!item || item.status === status) return;
    this.commit(this.items().map(a => a.id === id ? {...a, status} : a));
    this.notify('Moved to ' + status);
  }
  remove(id: string) {
    this.commit(this.items().filter(a => a.id !== id));
    this.close();
    this.notify('Application deleted');
  }
  reset() {
    this.commit(seedApplications());
    this.notify('Demo applications restored');
  }
  clear() {
    this.commit([]);
    this.notify('Workspace cleared');
  }
  export() {
    const url = URL.createObjectURL(new Blob(['\uFEFF' + csvText(this.items())], {type: 'text/csv;charset=utf-8'}));
    const link = document.createElement('a');
    link.href = url; link.download = 'careeratlas-applications.csv'; link.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    this.notify('CSV report downloaded');
  }
}
