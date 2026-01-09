import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RepeatSection } from './repeat-section';

describe('RepeatSection', () => {
  let component: RepeatSection;
  let fixture: ComponentFixture<RepeatSection>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RepeatSection]
    })
    .compileComponents();

    fixture = TestBed.createComponent(RepeatSection);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
