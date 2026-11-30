import { Component, OnInit } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import {
  MatDialogActions,
  MatDialogClose,
  MatDialogContent,
  MatDialogRef,
  MatDialogTitle
} from '@angular/material/dialog';
import { ApiService } from '../api.service';
import { ParishContact, ParishDetails } from '../parish';

@Component({
  selector: 'parish-details-dialog',
  standalone: true,
  imports: [
    FormsModule,
    MatButtonModule,
    MatDialogTitle,
    MatDialogContent,
    MatDialogActions,
    MatDialogClose
  ],
  templateUrl: './parish-details-dialog.component.html',
  styleUrl: './parish-details-dialog.component.css'
})
export class ParishDetailsDialog implements OnInit {
  parish: ParishDetails = { name: '', vicar: '', leaders: [], coordinators: [] };
  loading = true;
  loaded = false;
  saving = false;
  errorMessage = '';

  constructor(
    private apiService: ApiService,
    public dialogRef: MatDialogRef<ParishDetailsDialog>
  ) {}

  ngOnInit(): void {
    this.loadParish();
  }

  loadParish(): void {
    this.loading = true;
    this.errorMessage = '';
    this.apiService.getParish().subscribe({
      next: parish => {
        this.parish = {
          ...parish,
          leaders: parish.leaders.map(contact => ({ ...contact })),
          coordinators: parish.coordinators.map(contact => ({ ...contact }))
        };
        this.loaded = true;
        this.loading = false;
      },
      error: () => {
        this.errorMessage = 'Unable to load parish details. Check the server connection and retry.';
        this.loading = false;
      }
    });
  }

  addContact(group: 'leaders' | 'coordinators'): void {
    this.parish[group].push(this.createContact());
  }

  removeContact(group: 'leaders' | 'coordinators', index: number): void {
    this.parish[group].splice(index, 1);
  }

  save(form: NgForm): void {
    this.errorMessage = '';
    if (form.invalid || this.saving) {
      return;
    }

    this.saving = true;
    this.apiService.updateParish(this.parish).subscribe({
      next: parish => this.dialogRef.close(parish),
      error: error => {
        this.errorMessage = error.error?.error || 'Unable to save parish details.';
        this.saving = false;
      }
    });
  }

  private createContact(): ParishContact {
    return {
      name: '',
      position: '',
      family: '',
      phone: '',
      mail: '',
      photourl: '/assets/person.jpg'
    };
  }
}
