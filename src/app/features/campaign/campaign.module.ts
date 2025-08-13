import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CampaignComponent } from './campaign/campaign.component';
import { ProjectHeroComponent } from './project-hero/project-hero.component';
import { CampaignStatsCardComponent } from './campaign-stats-card/campaign-stats-card.component';
import { ProjectDescriptionComponent } from './project-description/project-description.component';
import { RewardListComponent } from './reward-list/reward-list.component';
import { RewardCardComponent } from './reward-card/reward-card.component';
import { HeaderComponent } from './header/header.component';
import { RouterModule } from '@angular/router';

@NgModule({
  declarations: [
    CampaignComponent,
    HeaderComponent,
    ProjectHeroComponent,
    CampaignStatsCardComponent,
    ProjectDescriptionComponent,
    RewardListComponent,
    RewardCardComponent,
  ],
  imports: [CommonModule, RouterModule],
  exports: [CampaignComponent],
})
export class CampaignModule {}
