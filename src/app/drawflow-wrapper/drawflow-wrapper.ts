import { Component, signal } from '@angular/core';
import { DrawJs } from '../draw-js/draw-js';
import { FormlyFieldConfig, FormlyForm, FormlyFormOptions } from '@ngx-formly/core';
import { ReactiveFormsModule, UntypedFormGroup } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Capitalize } from '../shared/directives/capitalize/capitalize';
import { MatButtonModule } from '@angular/material/button';
import { debounceTime, takeUntil } from 'rxjs';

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
  imports: [CommonModule, DrawJs, FormlyForm, ReactiveFormsModule, Capitalize, MatButtonModule],
  templateUrl: './drawflow-wrapper.html',
  standalone: true,
  styleUrl: './drawflow-wrapper.scss',
})
export class DrawflowWrapper {
  form = new UntypedFormGroup({});
  model = {};
  options: FormlyFormOptions = {};
  selectedNodeId: string = '';

  drawflow: any;

  fields: FormlyFieldConfig[] = [];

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
          key: 'name',
          type: 'input',
          modelOptions: {
            updateOn: 'blur',
            // debounce: {
            //   default: 2000
            // }
          },
          props: {
            label: 'Name',
            placeholder: 'name placeholder',
            required: true,
          },
        },
        {
          key: 'description',
          type: 'textarea',
          props: {
            label: 'Description',
            placeholder: 'description placeholder',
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
          key: 'name',
          type: 'input',
          props: {
            label: 'Name',
            placeholder: 'name placeholder',
            required: true,
          },
        },
        {
          key: 'checkbox',
          type: 'checkbox',
          props: {
            label: 'active',
          },
        },
      ],
    },
    {
      name: 'whatsapp',
      description: 'whatsapp asset',
      inputValue: 'value',
      fields: [
        {
          key: 'name',
          type: 'input',
          props: {
            label: 'Name',
            placeholder: 'name placeholder',
            required: true,
          },
        },
        {
          key: 'number',
          type: 'select',
          props: {
            label: 'Number',
            placeholder: 'Select a number',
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
    this.form = new UntypedFormGroup({});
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

  handleFormlyChange(event: Record<string, string>) {
    console.log(event);
    Object.values(this.drawflow.drawflow.Home.data).map((e: any) => {
      if (e.data.uuid === event['nodeId']) {
        e['populateData'] = event;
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

  handleDrawflow(event: any) {
    this.drawflow = event;
  }
}
