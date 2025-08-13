import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CampaignStatsCardComponent } from './campaign-stats-card.component';

describe('CampaignStatsCardComponent', () => {
  let component: CampaignStatsCardComponent;
  let fixture: ComponentFixture<CampaignStatsCardComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [CampaignStatsCardComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CampaignStatsCardComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
