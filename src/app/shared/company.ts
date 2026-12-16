import { Component, input, computed } from '@angular/core';
@Component({
  selector:'app-company', template: '<span class="company-avatar" [style.background]="color()[0]" [style.color]="color()[1]">{{initials()}}</span>'
})
export class Company {
  name = input.required<string>();
  initials = computed(() => this.name().split(/\s+/).filter(Boolean).slice(0,2).map(x => x[0].toUpperCase()).join(''));
  color = computed(() => {
    const palettes = [['#e3ebff','#375dbe'],['#ede6fe','#7659c4'],['#ddf5ed','#167d61'],['#ffeadb','#b46730'],['#fce6ed','#ac5374'],['#e8ebf1','#52657c']];
    return palettes[[...this.name()].reduce((a,b)=>a+b.charCodeAt(0),0)%palettes.length];
  });
}
