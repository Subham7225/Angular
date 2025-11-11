import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-dashboard-itme',
  standalone: true,
  imports: [],
  templateUrl: './dashboard-itme.component.html',
  styleUrl: './dashboard-itme.component.css',
  // host:{
  //   class:'dashboard-item'
  // }
})
export class DashboardItemComponent {
@Input({required:true}) image! : {src:string;alt:string}
@Input({required:true}) title! : string
}
