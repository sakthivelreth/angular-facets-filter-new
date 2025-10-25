import { Component, signal, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

interface DriveRow {
  Enclosure: string;
  'Slot Number': string;
  'Bus Protocol': string;
  'Media Type': string;
}

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css'],
})
export class AppComponent {
  // ✅ dataset
  data: DriveRow[] = [
    {
      Enclosure: 'A',
      'Slot Number': '1',
      'Bus Protocol': 'SAS',
      'Media Type': 'SSD',
    },
    {
      Enclosure: 'A',
      'Slot Number': '2',
      'Bus Protocol': 'SATA',
      'Media Type': 'HDD',
    },
    {
      Enclosure: 'B',
      'Slot Number': '3',
      'Bus Protocol': 'SAS',
      'Media Type': 'HDD',
    },
    {
      Enclosure: 'C',
      'Slot Number': '4',
      'Bus Protocol': 'SATA',
      'Media Type': 'SSD',
    },
  ];

  // ✅ available columns
  columns = Object.keys(this.data[0]) as (keyof DriveRow)[];

  // ✅ reactive state
  activeFilters = signal<Record<string, string>>({});
  selectedColumn = signal<keyof DriveRow | null>(null);
  showColumnDropdown = signal(false);
  showValueDropdown = signal(false);
  searchInput = signal('');

  // ✅ filtered table
  filteredData = computed(() =>
    this.data.filter((row) =>
      Object.entries(this.activeFilters()).every(
        ([col, val]) => row[col as keyof DriveRow] === val
      )
    )
  );

  // ✅ value list for selected column
  possibleValues = computed(() => {
    const col = this.selectedColumn();
    if (!col) return [];
    const allValues = Array.from(new Set(this.data.map((d) => d[col])));
    return allValues;
  });

  // ✅ filtered columns (exclude already selected)
  availableColumns = computed(() =>
    this.columns.filter((col) => !(col in this.activeFilters()))
  );

  // ----- EVENTS -----
  onFocusSearch() {
    if (!this.selectedColumn()) {
      this.showColumnDropdown.set(true);
      this.showValueDropdown.set(false);
    }
  }

  selectColumn(col: keyof DriveRow) {
    this.selectedColumn.set(col);
    this.showColumnDropdown.set(false);
    this.showValueDropdown.set(true);
    this.searchInput.set('');
  }

  selectValue(val: string) {
    const col = this.selectedColumn();
    if (!col) return;
    this.activeFilters.update((f) => ({ ...f, [col]: val }));
    this.selectedColumn.set(null);
    this.showValueDropdown.set(false);
    this.searchInput.set('');
  }

  removeChip(col: string) {
    this.activeFilters.update((f) => {
      const { [col]: _, ...rest } = f;
      return rest;
    });
  }
}
