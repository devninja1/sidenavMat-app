import { CommonModule } from '@angular/common';
import { Component, input, signal } from '@angular/core';
import { MatIconModule } from '@angular/material/icon';
import { MatListModule } from '@angular/material/list';
import { RouterLink, RouterLinkActive } from '@angular/router';
// import { trigger, transition, style, animate } from '@angular/animations';



import { MenuItem } from '../../../model/menuItem';


@Component({
  selector: 'app-menu-item',
  imports: [RouterLink, RouterLinkActive, MatIconModule, MatListModule, CommonModule],
  standalone: true,
  // animations: [
  //   trigger('expandContractMenu', [
  //     transition(':enter', [
  //       style({ opacity: 0, height: '0px' }),
  //       animate('500ms ease-in-out', style({ height: '*', opacity: 1 }))
  //     ]),
  //     transition(':leave', [
  //       // style({ height: '*', opacity: 1 }),
  //       animate('500ms ease-in-out', style({ opacity: 0, height: '0px' }))
  //     ])
  //   ])
  // ],
  templateUrl: './menu-item.component.html',
  styleUrl: './menu-item.component.scss'
})
export class MenuItemComponent {


  item = input.required<MenuItem>();
  collapsed = input.required<boolean>();
  nestedMenuOpen = signal(false);

  toggleNestedMenu() {
    if (!this.item().subItems) {
      return;
    }
    this.nestedMenuOpen.set(!this.nestedMenuOpen());
  }


}
