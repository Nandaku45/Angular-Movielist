import { Component, signal } from '@angular/core';

@Component({
  selector: 'app-root',
  templateUrl: './app.html',
  standalone: false,
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('nestedcomponent');
  movies_display(){
    let maindiv=document.getElementById('main');
    if(maindiv){
      maindiv.style.display="none";
      
    }
    const div=document.getElementById('movies')
    if(div){
      div.style.display="block"
    }
  }
}
