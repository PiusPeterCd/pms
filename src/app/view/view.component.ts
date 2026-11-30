import {NestedTreeControl} from '@angular/cdk/tree';
import { Component, inject } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import {MatIconModule} from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import {CdkAccordionModule} from '@angular/cdk/accordion';
import { HttpClient, HttpClientModule } from '@angular/common/http';
import {MatGridListModule} from '@angular/material/grid-list';
import { RouterLink } from '@angular/router';
import { ApiService } from '../api.service';
import { ParishDetails } from '../parish';

@Component({
  selector: 'app-view',
  standalone: true,
  imports: [ MatButtonModule, MatIconModule,CdkAccordionModule,HttpClientModule,MatGridListModule, RouterLink],
  templateUrl: './view.component.html',
  styleUrl: './view.component.css'
})


export class ViewComponent {
  private blockUrl="/assets/data/blocks.json";
  private http=inject(HttpClient)
  parish: ParishDetails = { name: '', vicar: '', leaders: [], coordinators: [] };
  parishError = '';
  blocks: any[] = [];
  // items = ['Block 1', 'Block 2', 'Block 3', 'Block 4', 'Block 5'];
  // units=[{
  //   'id':1,
  //   'name':'St francis xavier'
  // },{
  //   'id':2,
  //   'name':'St francis xavier'
  // }]
constructor(public apiService:ApiService){
  this.fetchBlock();
  this.fetchParish();
  this.apiService.parishUpdates
    .pipe(takeUntilDestroyed())
    .subscribe(parish => {
      this.parish = parish;
      this.parishError = '';
    });
}
  fetchParish(){
    this.apiService.getParish().subscribe({
      next: parish => {
        this.parish = parish;
        this.parishError = '';
      },
      error: () => {
        this.parishError = 'Unable to load parish leadership details.';
      }
    });
  }
  fetchBlock(){
    this.http.get(this.blockUrl).subscribe((res:any)=>{
      this.blocks = res || [];
      this.blocks.forEach((block: any) => {
        block.units = block.units || [];
        this.apiService.getUnitbyBlock(block.block_id).subscribe((response: any) => {
          block.units = response || [];
        });
      });
    })
  }
  expandedIndex = 0;
}
