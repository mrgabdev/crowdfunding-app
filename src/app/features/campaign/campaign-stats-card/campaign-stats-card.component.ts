import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-campaign-stats-card',
  standalone: false,
  templateUrl: './campaign-stats-card.component.html',
  styleUrl: './campaign-stats-card.component.css',
})

// The data should be pulled from an API, may in the future
export class CampaignStatsCardComponent implements OnInit {
  current: number = 89914;
  goal: number = 100000;
  totalBackers: number = 5007;
  daysLeft: number = 56;
  progressPercent: string = '0%';

  ngOnInit(): void {
    this.calculateProgress();
  }

  calculateProgress(): void {
    const percent = this.current / this.goal;
    const progress = percent * 100;
    this.progressPercent = `${progress.toFixed(2)}%`;
  }
}
