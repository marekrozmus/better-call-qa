import { ComponentFixture, TestBed } from '@angular/core/testing';
import { BatchResults } from './batch-results';

describe('BatchResults', () => {
  let component: BatchResults;
  let fixture: ComponentFixture<BatchResults>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [BatchResults],
    }).compileComponents();

    fixture = TestBed.createComponent(BatchResults);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
