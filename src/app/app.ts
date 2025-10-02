import { CommonModule } from '@angular/common';
import { Component, computed, OnInit, signal } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatSidenavModule } from '@angular/material/sidenav';
import { MatToolbarModule } from '@angular/material/toolbar';
import { RouterOutlet } from '@angular/router';
import { CustomSidenav } from './layout/sidenav/custom-sidenav';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet,
     CommonModule,
      MatToolbarModule,
      MatButtonModule,
      MatIconModule,
      MatSidenavModule,
      CustomSidenav
   ],
  standalone: true,
  providers: [],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App implements OnInit {
  protected readonly title = signal('sidenavMat-app');
  collapsed = signal(false);
  sideNavWidth = computed(() => this.collapsed() ? '90px' : '250px');
 
  ngOnInit(): void {
    console.log(this.sideNavWidth());
  }

}
