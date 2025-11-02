import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DrawJs } from './draw-js';

describe('DrawJs', () => {
  let component: DrawJs;
  let fixture: ComponentFixture<DrawJs>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DrawJs]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DrawJs);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
