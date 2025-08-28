import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CampaingTitleCardComponent } from './campaing-title-card.component';

describe('CampaingTitleCardComponent', () => {
  let component: CampaingTitleCardComponent;
  let fixture: ComponentFixture<CampaingTitleCardComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [CampaingTitleCardComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CampaingTitleCardComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
