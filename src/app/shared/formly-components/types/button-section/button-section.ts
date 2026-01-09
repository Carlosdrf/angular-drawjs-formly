import { Component } from '@angular/core';
import { FieldType } from '@ngx-formly/core';
import { Button } from '../../../button/button';

@Component({
  selector: 'app-button-section',
  imports: [Button],
  templateUrl: './button-section.html',
  styleUrl: './button-section.scss',
})
export class ButtonSection extends FieldType {
  onClick($event: Event) {
    if (this.props.click) {
      this.props.click($event);
    }
  }
}
