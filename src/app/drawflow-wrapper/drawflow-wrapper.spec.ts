import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DrawflowWrapper } from './drawflow-wrapper';

describe('DrawflowWrapper', () => {
  let component: DrawflowWrapper;
  let fixture: ComponentFixture<DrawflowWrapper>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DrawflowWrapper]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DrawflowWrapper);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
