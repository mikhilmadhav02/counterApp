import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-counter',
  templateUrl: './counter.component.html',
  styleUrls: ['./counter.component.css']
})
export class CounterComponent implements OnInit {

counter=0
historyDetails:any=[]
animate=false
  constructor() { }

  ngOnInit(): void {
  }
  clicked(value:any){
   if(value=='-'){
    this.counter-=1
    this.historyDetails.push(`Counter value Decremented, the updated value is ${this.counter}`)
   }else if(value=='+'){
    this.counter+=1
    this.historyDetails.push(`Counter value Incremented, the updated value is ${this.counter}`)
   }else if(value=='reset'){
    this.counter=0
    this.historyDetails.push(`Counter value Reset, the updated value is ${this.counter}`)
   }
   this.triggerAnimation();
  }
  historyCleared(value:any){
    this.historyDetails=[]
  }
  triggerAnimation() {
    this.animate = true;
    setTimeout(() => this.animate = false, 300);
  }
}
