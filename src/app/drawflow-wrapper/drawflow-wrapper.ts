import { Component, signal } from '@angular/core';
import { DrawJs } from '../draw-js/draw-js';
import { FormlyRenderModule } from '../app.module';
import { FormlyFieldConfig, FormlyForm } from '@ngx-formly/core';
import {
  AbstractControl,
  FormControl,
  FormGroup,
  FormsModule,
  ReactiveFormsModule,
  ɵInternalFormsSharedModule,
} from '@angular/forms';
import { DrawflowExport } from 'drawflow';
import { CommonModule } from '@angular/common';
import { Capitalize } from '../shared/directives/capitalize/capitalize';
import { MatButtonModule } from '@angular/material/button';

interface Element {
  name: string;
  description: string;
  inputValue: string;
  fields: FormlyFieldConfig[];
  populateData?: any;
}

export interface ObjType {
  uuid: string;
  name?: string;
  inputvalue?: string;
  description?: string;
  populateData?: any;
  nodeId?: string;
}

export interface NodeData {
  data: ObjType;
  populateData: any;
}

@Component({
  selector: 'app-drawflow-wrapper',
  imports: [
    CommonModule,
    DrawJs,
    FormlyRenderModule,
    FormlyForm,
    ɵInternalFormsSharedModule,
    FormsModule,
    ReactiveFormsModule,
    Capitalize,
    MatButtonModule,
  ],
  templateUrl: './drawflow-wrapper.html',
  styleUrl: './drawflow-wrapper.scss',
})
export class DrawflowWrapper {
  form = new FormGroup({});
  model = {};
  selectedNodeId: string = '';

  drawflow: any;

  fields: FormlyFieldConfig[] = [
    {
      key: 'input',
      type: 'input',
      template: '<p class="text-center">no form set</p>',
    },
  ];

  elements: Element[] = [
    {
      name: 'dispatch',
      description: 'dispatch asset',
      inputValue: 'dispatch',
      populateData: {
        input: 'a populated data',
      },
      fields: [
        {
          key: 'input',
          type: 'input',
          props: {
            label: 'Input',
            placeholder: 'Input placeholder',
            required: true,
          },
        },
        {
          key: 'textarea',
          type: 'textarea',
          props: {
            label: 'Textarea',
            placeholder: 'Textarea placeholder',
            required: true,
          },
        },
      ],
    },
    {
      name: 'email',
      description: 'email asset',
      inputValue: 'other',
      fields: [
        {
          key: 'input',
          type: 'input',
          props: {
            label: 'Input',
            placeholder: 'Input placeholder',
            required: true,
          },
        },
        {
          key: 'checkbox',
          type: 'checkbox',
          props: {
            label: 'Checkbox',
          },
        },
      ],
    },
    {
      name: 'whatsapp',
      description: 'jlahfjklasdjkfa',
      inputValue: 'value',
      fields: [
        {
          key: 'input',
          type: 'input',
          props: {
            label: 'Input',
            placeholder: 'Input placeholder',
            required: true,
          },
        },
        {
          key: 'select',
          type: 'select',
          props: {
            label: 'Select',
            placeholder: 'Select placeholder',
            required: true,
            options: [
              { label: 'Option 1', value: '1' },
              { label: 'Option 2', value: '2' },
              { label: 'Option 3', value: '3' },
            ],
          },
        },
        {
          key: 'radio',
          type: 'radio',
          props: {
            label: 'Radio',
            required: true,
            options: [
              { label: 'Option 1', value: '1' },
              { label: 'Option 2', value: '2' },
            ],
          },
        },
      ],
    },
  ];

  drag(event: DragEvent) {
    const target = event.target as HTMLElement;

    if (target.hasAttributes()) {
      const attributes = target.attributes;

      for (let attribute of attributes) {
        if (attribute.name.startsWith('data-')) {
          const dataKey = attribute.name.substring(5);

          event.dataTransfer?.setData(dataKey, attribute.value);
        }
      }
    }
  }

  selectNode(event: ObjType) {
    Object.values(this.drawflow.drawflow.Home.data).map((e: any) => {
      if (e.data.uuid === event.uuid) {
        event.populateData = e['populateData'];
        this.handleNodeEvent(event);
      }
    });
  }

  handleNodeEvent(event: ObjType) {
    this.elements.forEach((element) => {
      if (element.name === event.name) {
        this.selectedNodeId = event.uuid;
        this.fields = [
          ...element.fields,
          {
            key: 'nodeId',
            defaultValue: event.uuid,
            type: 'input',
            hooks: {
              onChanges: (field) => {
                field.formControl?.setValue(event.uuid);
              },
            },
            hide: true,
          },
        ];

        this.model = event.populateData ?? {
          ...(element.populateData ? element.populateData : {}),
        };
      }
    });
  }

  sendFlowForms() {
    const formsData: { name: string | undefined; value: any }[] = [];
    Object.values(this.drawflow.drawflow.Home.data as NodeData[]).map((e: NodeData) => {
      formsData.push({
        name: e.data.name,
        value: e.populateData,
      });
    });
    alert(JSON.stringify(formsData, null, 2));
  }

  handleFormlyChange(event: any) {
    Object.values(this.drawflow.drawflow.Home.data).map((e: any) => {
      if (e.data.uuid === event.nodeId) {
        e['populateData'] = event;
      }
    });
  }

  handleDrawflow(event: any) {
    this.drawflow = event;
  }
}
