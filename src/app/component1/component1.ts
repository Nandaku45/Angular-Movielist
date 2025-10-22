import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-component1',
  standalone: false,
  templateUrl: './component1.html',
  styleUrl: './component1.css'
})
export class Component1 {
  @Input() name='';
  @Input() imageurl='';
  @Input() url!:string;
  gotopage(url:string){
    window.open(url,'_blank')
  }
}
