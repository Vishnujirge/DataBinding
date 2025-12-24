const cl = console.log;

import { Component } from '@angular/core';


@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent {
  title = 'dataBinding';


  searchValue ! : String;
  onSearch(ele:HTMLInputElement):void{
    console.log(ele.value)
    this.searchValue = ele.value;
     ele.value = '';
  }
  ////////////////////////_ 2 _///////////////

  searchValue01 ! : string;
  onSearch01(ele1 : HTMLInputElement): void{
    cl(ele1.value)    
    this.searchValue01 = ele1.value;
    ele1.value = '';
  } 

  searchValue02 ! :string;
onSearch02(ele2 : HTMLInputElement):void{
  cl(ele2.value)
  this.searchValue02 = ele2.value;
  ele2.value =''
}



searchValue03!: string;
onSearch03(ele3: HTMLInputElement):void {
  this.searchValue03 = ele3.value;
  ele3.value = '';
}










}
