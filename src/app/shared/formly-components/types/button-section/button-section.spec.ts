import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ButtonSection } from './button-section';

describe('ButtonSection', () => {
  let component: ButtonSection;
  let fixture: ComponentFixture<ButtonSection>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ButtonSection]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ButtonSection);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
