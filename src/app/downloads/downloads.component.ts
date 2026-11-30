import { Component, OnInit } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatTabsModule } from '@angular/material/tabs';
import { forkJoin } from 'rxjs';
import * as XLSX from 'xlsx';
import { ApiService } from '../api.service';

type DetailRecord = Record<string, unknown>;

@Component({
  selector: 'app-downloads',
  standalone: true,
  imports: [MatButtonModule, MatIconModule, MatTabsModule],
  templateUrl: './downloads.component.html',
  styleUrl: './downloads.component.css'
})
export class DownloadsComponent implements OnInit {
  families: DetailRecord[] = [];
  members: DetailRecord[] = [];
  loading = true;
  errorMessage = '';

  constructor(private apiService: ApiService) {}

  ngOnInit(): void {
    forkJoin({
      families: this.apiService.getallFamily(),
      members: this.apiService.getAllMembers()
    }).subscribe({
      next: ({ families, members }) => {
        this.families = Array.isArray(families) ? families : [];
        this.members = Array.isArray(members) ? members : [];
        this.loading = false;
      },
      error: () => {
        this.errorMessage = 'Could not load records. Check the server connection and retry.';
        this.loading = false;
      }
    });
  }

  downloadExcel(records: DetailRecord[], sheetName: string, fileName: string): void {
    if (!records.length) {
      return;
    }

    const columns = Array.from(new Set(records.flatMap(record => Object.keys(record))));
    const rows = records.map(record => Object.fromEntries(
      columns.map(column => [column, this.formatCell(record[column])])
    ));
    const worksheet = XLSX.utils.json_to_sheet(rows, { header: columns });
    worksheet['!cols'] = columns.map(column => ({ wch: Math.min(Math.max(column.length + 2, 14), 32) }));

    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, sheetName);
    XLSX.writeFile(workbook, fileName);
  }

  isActive(status: unknown): boolean {
    return String(status) === '1';
  }

  statusLabel(status: unknown): string {
    return this.isActive(status) ? 'Active' : 'Inactive';
  }

  private formatCell(value: unknown): string | number | boolean {
    if (value === null || value === undefined) {
      return '';
    }
    if (Array.isArray(value)) {
      return value.map(item => this.formatCell(item)).join(', ');
    }
    if (typeof value === 'object') {
      return JSON.stringify(value);
    }
    return value as string | number | boolean;
  }
}