import { Component, Inject } from '@angular/core';
import {MatCardModule} from '@angular/material/card';
import {MatButtonModule} from '@angular/material/button';
import {
  MatDialog,
  MAT_DIALOG_DATA,
  MatDialogRef,
  MatDialogTitle,
  MatDialogContent,
  MatDialogActions,
  MatDialogClose,
} from '@angular/material/dialog';
import {FormsModule} from '@angular/forms';
import {MatInputModule} from '@angular/material/input';
import {MatFormFieldModule} from '@angular/material/form-field';
import { AddUnitDialog } from './add.unit.component';
import { UpdateUnitDialog } from './update.unit.component';
import { DeleteUnitDialog } from './delete.unit.component';
import { DeleteFamilyDialog } from './delete.family.component';
import { ParishDetailsDialog } from './parish-details-dialog.component';

@Component({
  selector: 'app-update',
  standalone: true,
  imports: [MatCardModule,MatButtonModule,MatFormFieldModule, MatInputModule, FormsModule],
  templateUrl: './update.component.html',
  styleUrl: './update.component.css'
})

export class UpdateComponent {
 
  constructor(public dialog: MatDialog) {}
  onAdd(): void {
    const dialogRef = this.dialog.open(AddUnitDialog, {
      panelClass: 'update-dialog-panel'
    });
   
  }
  onUpdate(){
    const dialogRef = this.dialog.open(UpdateUnitDialog, {
      panelClass: 'update-dialog-panel'
    });
  }
  ondeleteunit(){
    const dialogRef = this.dialog.open(DeleteUnitDialog, {
      panelClass: 'update-dialog-panel'
    });
  }
  onDeleteFamily(){
    const dialogRef = this.dialog.open(DeleteFamilyDialog, {
      panelClass: 'update-dialog-panel'
    });
  }
  onUpdateParish(): void {
    this.dialog.open(ParishDetailsDialog, {
      panelClass: 'update-dialog-panel',
      width: '900px',
      maxWidth: '95vw'
    });
  }
}