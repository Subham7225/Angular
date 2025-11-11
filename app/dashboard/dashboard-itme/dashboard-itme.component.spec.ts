import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DashboardItmeComponent } from './dashboard-itme.component';

describe('DashboardItmeComponent', () => {
  let component: DashboardItmeComponent;
  let fixture: ComponentFixture<DashboardItmeComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DashboardItmeComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DashboardItmeComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
