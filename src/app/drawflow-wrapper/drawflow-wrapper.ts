import { Component } from '@angular/core';
import { DrawJs } from '../draw-js/draw-js';
import { FormlyFieldConfig, FormlyForm, FormlyFormOptions } from '@ngx-formly/core';
import { ReactiveFormsModule, UntypedFormGroup } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { MatButtonModule } from '@angular/material/button';
import { Capitalize } from '../shared/pipes/capitalize-pipe';
import { MatExpansionModule } from '@angular/material/expansion';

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
    FormlyForm,
    ReactiveFormsModule,
    Capitalize,
    MatButtonModule,
    MatExpansionModule,
  ],
  templateUrl: './drawflow-wrapper.html',
  standalone: true,
  styleUrl: './drawflow-wrapper.scss',
})
export class DrawflowWrapper {
  form = new UntypedFormGroup({});
  model: any = {};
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
          template: '<div class="text-center mb-2">Update on Blur form</div>',
          fieldGroup: [],
        },
        {
          key: 'name',
          type: 'input',
          modelOptions: {
            updateOn: 'blur',
          },
          props: {
            label: 'Name',
            placeholder: 'name placeholder',
            description: 'update on blur field',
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
          modelOptions: {
            debounce: {
              default: 1,
            },
          },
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
    {
      name: 'Reactive Form',
      description: 'fields and possible values depends on another field value',
      inputValue: 'value',
      fields: [
        {
          key: 'slotType',
          type: 'select',
          props: {
            label: 'Slot Name',
            required: true,
            options: [
              {
                label: 'Plain Text',
                value: 'text',
              },
              {
                label: 'None',
                value: 'none',
              },
            ],
          },
        },
        {
          key: 'messageText',
          type: 'input',
          expressions: {
            hide: (field: FormlyFieldConfig) => {
              return field.model.slotType !== 'text';
            },
          },
          props: {
            label: 'Prompt',
            required: true,
          },
        },
      ],
    },
    {
      name: 'Repeated form',
      description: 'testing the field array type',
      inputValue: 'value',
      fields: [
        {
          key: 'type',
          type: 'select',
          props: {
            label: 'Select type',
            description: 'Type field',
            options: [
              {
                label: 'Plain Text',
                value: 'text',
              },
              {
                label: 'SSML',
                value: 'ssml',
              },
            ],
          },
        },
        {
          key: 'plainTextGroup',
          defaultValue: [''],
          type: 'repeat',
          props: {
            btnText: 'Add variant',
            max: 3,
          },
          fieldArray: {
            fieldGroup: [
              {
                fieldGroup: [
                  {
                    type: 'textarea',
                    key: 'message',
                    props: {
                      rows: 3,
                      label: 'Plain text message',
                      description: 'plain text message',
                    },
                  },
                ],
              },
            ],
          },
          expressions: {
            hide: () => {
              return this.model.type !== 'text';
            },
          },
        },
        {
          key: 'ssmlMessageGroup',
          type: 'repeat',
          defaultValue: [''],
          props: {
            btnText: 'Add variant',
            max: 3,
          },
          fieldArray: {
            type: 'input',
            key: 'message',
            props: {
              label: 'SSML message',
              description: 'ssml message',
            },
          },
          expressions: {
            hide: () => {
              return this.model.type !== 'ssml';
            },
          },
        },
      ],
    },
    {
      name: 'Other Repeated form',
      description: 'testing the field array type',
      inputValue: 'value',
      fields: [
        {
          key: 'messageGroups',
          // defaultValue: [''],
          type: 'repeat',
          props: {
            btnText: 'Add variant',
            max: 3,
          },
          fieldArray: {
            fieldGroup: [
              {
                type: 'select',
                key: 'type',
                props: {
                  label: 'Plain text message',
                  description: 'plain text message',
                  options: [
                    {
                      label: 'Plain Text',
                      value: 'plainText',
                    },
                    {
                      label: 'None',
                      value: 'none',
                    },
                  ],
                },
              },
              {
                type: 'input',
                key: 'message',
                props: {
                  label: 'Plain text message',
                  description: 'plain text message',
                },
                expressions: {
                  hide: (field: FormlyFieldConfig) => {
                    if (!field.model) return false;
                    return field.model.type !== 'plainText';
                  },
                },
              },
            ],
          },
        },
      ],
    },
    {
      name: 'Repeating Lex conditional branching',
      description: 'testing the field array type',
      inputValue: 'value',
      fields: [
        {
          key: 'branchArray',
          type: 'branching',
          defaultValue: [
            {
              name: 'default branch',
              kind: 'default',
            },
            {
              name: 'Branch1',
              kind: 'conditional',
            },
          ],
          props: {
            btnText: 'Add variant',
            max: 3,
          },
          fieldArray: {
            fieldGroup: [
              {
                key: 'kind',
                type: 'input',
                hide: true,
                resetOnHide: false,
                defaultValue: 'conditional',
                props: {
                  hidden: true,
                },
              },
              {
                key: 'name',
                type: 'input',
                props: {
                  label: 'branch name',
                },
                expressions: {
                  hide: (field) => {
                    return field.model.kind !== 'conditional';
                  },
                },
              },
              {
                key: 'expression',
                type: 'input',
                props: {
                  label: 'Condition expression',
                },
                expressions: {
                  hide: (field) => {
                    return field.model.kind !== 'conditional';
                  },
                },
              },
              {
                fieldGroup: [
                  {
                    type: 'select',
                    key: 'type',
                    props: {
                      label: 'Select type',
                      description: 'Type field',
                      options: [
                        {
                          label: 'Plain Text',
                          value: 'plainText',
                        },
                        {
                          label: 'None',
                          value: 'none',
                        },
                      ],
                    },
                  },
                  {
                    key: 'messageGroups',
                    type: 'repeat',
                    defaultValue: [''],
                    props: {
                      btnText: 'Add variant',
                      max: 3,
                    },
                    fieldArray: {
                      fieldGroup: [
                        {
                          type: 'input',
                          key: 'message',
                          props: {
                            label: 'Plain text message',
                            description: 'plain text message',
                          },
                          expressions: {
                            hide: (field: FormlyFieldConfig) => {
                              const model = field.parent?.parent?.parent?.model;
                              if (!model) return false;
                              return model.type !== 'plainText';
                            },
                          },
                        },
                      ],
                    },
                  },
                ],
              },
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
    console.log(formsData);
    alert(JSON.stringify(formsData, null, 2));
  }

  handleDrawflow(event: any) {
    this.drawflow = event;
  }
}
