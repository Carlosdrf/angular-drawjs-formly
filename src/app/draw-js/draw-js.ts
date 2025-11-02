import { Component, EventEmitter, model, OnInit, Output } from '@angular/core';
import Drawflow, { DrawflowExport } from 'drawflow';
import { ObjType } from '../drawflow-wrapper/drawflow-wrapper';

@Component({
  selector: 'app-draw-js',
  imports: [],
  templateUrl: './draw-js.html',
  styleUrl: './draw-js.scss',
})
export class DrawJs implements OnInit {
  @Output() selectedNode: EventEmitter<ObjType> = new EventEmitter();

  @Output() exportDrawflow: EventEmitter<DrawflowExport> = new EventEmitter();

  @Output() eventNode: EventEmitter<ObjType> = new EventEmitter();
  id!: HTMLElement | undefined | null;

  mobile_last_move!: TouchEvent;

  editor!: Drawflow;

  ngOnInit(): void {
    this.id = document.getElementById('drawflow');
    if (this.id !== null) {
      this.editor = new Drawflow(this.id);
      this.editor.start();
      this.editor.on('nodeRemoved', (nodeId) => {
        // actions for delete event
      });
    }
  }

  drop(event: DragEvent) {
    event.preventDefault();

    const dataTransferData: { [key: string]: string } = {};

    if (event.dataTransfer) {
      for (let data of event.dataTransfer.items) {
        const key = data.type;
        const value = event.dataTransfer.getData(key);
        dataTransferData[key] = value;
      }
    }

    const object: { [key: string]: any } = {};

    for (const [key, value] of Object.entries(dataTransferData)) {
      object[key] = value;
    }

    const uuid = Math.random().toString(36).substring(2, 12);
    this.addNodeToFlow(
      {
        uuid,
        ...object,
      },
      event.clientX,
      event.clientY
    );
  }

  addNodeToFlow(object: ObjType, posX: number, posY: number) {
    posX =
      posX *
        (this.editor.precanvas.clientWidth /
          (this.editor.precanvas.clientWidth * this.editor.zoom)) -
      this.editor.precanvas.getBoundingClientRect().x *
        (this.editor.precanvas.clientWidth /
          (this.editor.precanvas.clientWidth * this.editor.zoom));
    posY =
      posY *
        (this.editor.precanvas.clientHeight /
          (this.editor.precanvas.clientHeight * this.editor.zoom)) -
      this.editor.precanvas.getBoundingClientRect().y *
        (this.editor.precanvas.clientHeight /
          (this.editor.precanvas.clientHeight * this.editor.zoom));

    const detail = `<div id="${object.uuid}" class="node-flow">
            <div class='node-title'>
            ${object.name}</div>
          </div>`;

    const nodeId = this.editor.addNode(
      object.name || '',
      1,
      1,
      posX,
      posY,
      'asd',
      object,
      detail,
      false
    );

    this.editor.updateNodeDataFromId(nodeId, {
      ...object,
      nodeId: nodeId,
    });

    const trackNode = document.getElementById(object.uuid);
    if (trackNode) {
      trackNode.addEventListener('click', () => {
        this.selectedNode.emit(object);
      });
    }

    this.eventNode.emit(object);

    this.exportDrawflow.emit(this.editor.drawflow);
  }

  allowDrop(event: DragEvent) {
    event.preventDefault();
  }
}
