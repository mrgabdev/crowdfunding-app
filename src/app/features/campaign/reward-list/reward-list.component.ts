import { Component } from '@angular/core';

interface Reward {
  reward_name: string;
  pledge_amount: string;
  description: string;
  quantity_left: number;
}

@Component({
  selector: 'app-reward-list',
  standalone: false,
  templateUrl: './reward-list.component.html',
  styleUrl: './reward-list.component.css',
})
export class RewardListComponent {
  readonly rewardList: Reward[] = [
    {
      reward_name: 'Bamboo Stand',
      pledge_amount: 'Pledge $25 or more',
      description:
        "You get an ergonomic stand made of natural bamboo. You've helped us launch our promotional campaign, and you'll be added to a special Backer member list.",
      quantity_left: 101,
    },
    {
      reward_name: 'Black Edition Stand',
      pledge_amount: 'Pledge $75 or more',
      description:
        "You get a Black Special Edition computer stand and a personal thank you. You'll be added to our Backer member list. Shipping is included.",
      quantity_left: 64,
    },
    {
      reward_name: 'Mahogany Special Edition',
      pledge_amount: 'Pledge $200 or more',
      description:
        "You get two Special Edition Mahogany stands, a Backer T-Shirt, and a personal thank you. You'll be added to our Backer member list. Shipping is included.",
      quantity_left: 0,
    },
  ];
}
