import { AfterViewInit, Component, ElementRef, inject, input, viewChild } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators, AbstractControl } from '@angular/forms';
import { Application, Draft, MODES, SOURCES, STATUSES, Status, dateKey, validUrl } from '../core/model';
import { ApplicationStore } from '../core/application.store';

@Component({
  selector: 'app-editor', imports: [ReactiveFormsModule], templateUrl: './editor.html'
})
export class Editor implements AfterViewInit {
  readonly item = input<Application>();
  readonly initialStatus = input<Status>();
  readonly store = inject(ApplicationStore);
  private fb = inject(FormBuilder).nonNullable;
  readonly dialog = viewChild.required<ElementRef<HTMLDialogElement>>('dialog');
  readonly statuses = STATUSES; readonly modes = MODES; readonly sources = SOURCES;
  readonly form = this.fb.group({
    company: ['', [Validators.required, Validators.maxLength(80)]],
    role: ['', [Validators.required, Validators.maxLength(100)]],
    location: ['Remote', Validators.maxLength(100)], mode: this.fb.control<Draft['mode']>('Remote'),
    source: this.fb.control<Draft['source']>('LinkedIn'), status: this.fb.control<Status>('Saved'),
    date: [dateKey(), Validators.required], interview: [''], url: ['', (c: AbstractControl) => validUrl(c.value) ? null : {invalidUrl: true}],
    notes: ['', Validators.maxLength(1200)]
  });
  ngAfterViewInit() {
    const item = this.item();
    if (item) this.form.patchValue(item);
    else if (this.initialStatus()) this.form.controls.status.setValue(this.initialStatus()!);
    this.dialog().nativeElement.showModal();
  }
  submit() {
    this.form.markAllAsTouched();
    const draft = this.form.getRawValue();
    if (this.form.invalid || !draft.company.trim() || !draft.role.trim()) return;
    this.store.save({...draft, company: draft.company.trim(), role: draft.role.trim()}, this.item()?.id);
  }
  remove() { if (this.item() && confirm('Delete this application permanently?')) this.store.remove(this.item()!.id); }
}
