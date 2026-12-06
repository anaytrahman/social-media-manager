import { MatButtonModule } from '@angular/material/button';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatMenuModule } from '@angular/material/menu';
import { MatSelectModule } from '@angular/material/select';
import { MatSortModule } from '@angular/material/sort';
import { MatTableModule } from '@angular/material/table';
import { MatTooltipModule } from '@angular/material/tooltip';

/** Buttons, icons and tooltips — needed almost everywhere. */
export const MATERIAL_BUTTON_IMPORTS = [MatButtonModule, MatIconModule, MatTooltipModule] as const;

/** Form controls. Pair with ReactiveFormsModule in the component. */
export const MATERIAL_FORM_IMPORTS = [
  MatFormFieldModule,
  MatInputModule,
  MatSelectModule,
  MatCheckboxModule,
  MatDatepickerModule,
] as const;

export const MATERIAL_TABLE_IMPORTS = [MatTableModule, MatSortModule, MatCheckboxModule] as const;

export const MATERIAL_NAVIGATION_IMPORTS = [MatMenuModule, MatTooltipModule] as const;
