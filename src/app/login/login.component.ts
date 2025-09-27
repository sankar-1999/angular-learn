import { Component } from '@angular/core';
import { SampleComponent } from '../sample/sample.component';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-login',
  imports: [SampleComponent,FormsModule,CommonModule],
  templateUrl: './login.component.html',
  styleUrl: './login.component.css'
})
export class LoginComponent {
  show:boolean=true;
 name:any = 'sankar';
 imageUrl = "./assets/dhoni.jpg";
 img1 = "./assets/tst.webp";
 img2 = "./assets/tst1.webp";
 img3 = "./assets/tst2.webp"
 varb:any='test'
 imageUrl1="./assets/dhoni.jpg"
 subscribe:boolean = false;
 count:number = 0;
 res:any = "";
 data:any="";
 arr:any = ['sank','rev','dhoni','virat','raina'];
 arrObj:any = [
  {name:'Person1', mark:5,loc:'chennai'},
  {name:'malina',mark:9,loc:'kolkata'},
  {name:'person3',mark:8,loc:'banglore'},
  {name:'person3',mark:3,loc:'mumbai'},
  {name:'person3',mark:7,loc:'chennai'},

 ]


 getInput(inp:any){
  console.log(inp.target.value);
  this.varb = inp.target.value;
 }
 onClick(inp:any){
  //console.log(inp);
  if(inp==1){
    console.log("img 1 selected");
    this.imageUrl = this.imageUrl1;
  }
   else if(inp==2){
    console.log("img 2 selected")
    this.imageUrl = this.img1;
  }
   else if(inp==3){
    console.log("img 3 selected")
     this.imageUrl = this.img2;
  }
 else{
    console.log("img 4 selected")
     this.imageUrl = this.img3;
  }
 }

 sub(e:any){
  this.subscribe = !this.subscribe;
}
inc(inp:any){
  if(inp==0){
    this.count=0;
  }
  let prev = this.count;
  this.count = this.count + inp as number;
  if(this.count<0 || this.count>30){
    this.count = prev;
  }

}
}

