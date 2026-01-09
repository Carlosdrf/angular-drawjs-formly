import { Component } from '@angular/core';
import { FieldArrayType, FormlyField } from '@ngx-formly/core';
import { Button } from '../../../button/button';
import { MatIconModule } from '@angular/material/icon';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-repeat-section',
  imports: [FormlyField, Button, MatIconModule, CommonModule],
  templateUrl: './repeat-section.html',
  styleUrl: './repeat-section.scss',
})
export class RepeatSection extends FieldArrayType {
  /**
   *
   * @returns
   */
  handleVisibility() {
    const fieldAmount = this.field.fieldGroup?.length;
    const maxFields = this.props.max;
    if (fieldAmount == maxFields) {
      return false;
    }
    return true;
  }
}
