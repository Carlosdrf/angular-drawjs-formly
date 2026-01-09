import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ConditionalBranches } from './conditional-branches';

describe('ConditionalBranches', () => {
  let component: ConditionalBranches;
  let fixture: ComponentFixture<ConditionalBranches>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ConditionalBranches]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ConditionalBranches);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
