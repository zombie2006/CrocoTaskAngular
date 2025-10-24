import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

type WeekType = 'I' | 'II' | 'III' | 'IV';

@Component({
  selector: 'app-deals',
  templateUrl: './deals.component.html',
  styleUrls: ['./deals.component.scss'],
  standalone: true,
  imports: [FormsModule, CommonModule],
})
export class DealsComponent implements OnInit {
  spinValue: number | null = null;
  errorMessage = '';
  spinning = false;
  rotateDeg = 0;

  filter: WeekType | 'ALL' = 'ALL';
  activeWeek: string = 'ALL';
  weeks: (WeekType | 'ALL')[] = ['I', 'II', 'III', 'IV', 'ALL'];

  leaderboard: any[] = [];
  filteredLeaderboard: any[] = [];

  ngOnInit() {
    this.loadLeaderboard();
  }

  async loadLeaderboard() {
    try {
      const response = await fetch('https://jsonplaceholder.typicode.com/users');
      const users = await response.json();

      const weeks: WeekType[] = ['I', 'II', 'III', 'IV'];

      this.leaderboard = users.map((user: any, index: number) => ({
        customerId: user.id,
        loginName: user.username,
        place: index + 1,
        week: weeks[index % 4],
      }));

      while (this.leaderboard.length < 40) {
        this.leaderboard.push({
          customerId: Math.floor(Math.random() * 100000),
          loginName: 'user' + (this.leaderboard.length + 1),
          place: this.leaderboard.length + 1,
          week: weeks[this.leaderboard.length % 4],
        });
      }

      this.filteredLeaderboard = this.leaderboard;
    } catch (error) {
      console.error('Failed to load users:', error);
    }
  }

  spinWheel() {
    if (this.spinValue == null || this.spinValue < 1 || this.spinValue > 10) {
      this.errorMessage = 'აღნიშნული სექტორი ვერ მოიძებნა';
      return;
    }

    this.errorMessage = '';
    const sector = 360 / 10;
    const targetAngle = 3600 + (10 - this.spinValue) * sector;

    this.rotateDeg = targetAngle;
    this.spinning = true;

    setTimeout(() => {
      this.spinning = false;
    }, 4000);
  }

  setFilter(week: WeekType | 'ALL') {
    this.filter = week;
    this.activeWeek = week;
    this.filteredLeaderboard =
      week === 'ALL'
        ? this.leaderboard
        : this.leaderboard.filter((entry) => entry.week === week);
  }
}
