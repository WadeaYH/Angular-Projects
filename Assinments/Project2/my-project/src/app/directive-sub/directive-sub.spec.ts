import { ComponentFixture, TestBed } from '@angular/core/testing';
import { DirectiveSub } from './directive-sub';

describe('DirectiveSub', () => {
  let component: DirectiveSub;
  let fixture: ComponentFixture<DirectiveSub>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [DirectiveSub],
    }).compileComponents();

    fixture = TestBed.createComponent(DirectiveSub);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
