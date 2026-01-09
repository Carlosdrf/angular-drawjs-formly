import { Component } from '@angular/core';
import { FieldArrayType, FormlyField, FormlyFieldConfig } from '@ngx-formly/core';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatSelectModule } from '@angular/material/select';
import { CommonModule } from '@angular/common';
import { MatButtonModule } from '@angular/material/button';

@Component({
  selector: 'app-conditional-branches',
  imports: [MatFormFieldModule, MatSelectModule, FormlyField, CommonModule, MatButtonModule],
  templateUrl: './conditional-branches.html',
  styleUrl: './conditional-branches.scss',
})
export class ConditionalBranches extends FieldArrayType {
  // UI state: qué branch está seleccionado
  selectedIndex = 0;

  // helper para el label del branch
  getBranchLabel(field: FormlyFieldConfig, index: number): string {
    const name = field.model?.name as string | undefined;
    console.log(name);
    if (name && name.trim().length > 0) field.form?.get('name')?.setValue(`Branch${index}`);
    return name && name.trim().length > 0 ? name : `Branch${index}`;
  }

  override add(i?: number) {
    super.add(i);

    // si agregas al final, seleccionas el nuevo
    const length = this.field.fieldGroup?.length ?? 0;
    if (length > 0) {
      this.selectedIndex = length - 1;
    }
  }

  override remove(i: number) {
    super.remove(i);

    const length = this.field.fieldGroup?.length ?? 0;

    if (length === 0) {
      this.selectedIndex = 0;
      return;
    }

    // si borraste un branch antes del seleccionado, corre el índice
    if (this.selectedIndex > i) {
      this.selectedIndex--;
    }

    // si borraste justo el último y estaba seleccionado, mueve al anterior
    if (this.selectedIndex >= length) {
      this.selectedIndex = length - 1;
    }
  }
}
