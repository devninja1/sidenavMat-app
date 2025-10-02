import { Component, computed, Input, signal } from '@angular/core';
import { MenuItem } from '../../model/menuItem';
import { MatListModule } from '@angular/material/list';
import { CommonModule } from '@angular/common';
import { MatIconModule } from '@angular/material/icon';
import { MenuItemComponent } from '../menu/menu-item.component/menu-item.component';

@Component({
  selector: 'app-custom-sidenav',
  imports: [CommonModule, MatListModule, MatIconModule, MenuItemComponent],
  standalone: true,
  providers: [],
  templateUrl: './custom-sidenav.html',
  styleUrl: './custom-sidenav.scss'
})
export class CustomSidenav {

 sideNavCollapsed = signal(false);
  @Input()  set collapsed(value: boolean) {
    console.log(value);
    this.sideNavCollapsed.set(value);
  }


menuItems = signal<MenuItem[]>([
    { id: 1, label: 'Home', icon: 'home', route: '/home' },    
    { id: 2, label: 'About', icon: 'info', route: '/about' },
    { id: 3, label: 'Content', icon: 'video_library', route: '/content',
        subItems: [
            { id: 31, label: 'Articles', icon: 'article', route: '/content/articles' },
            { id: 32, label: 'Videos', icon: 'slideshow', route: '/content/videos' },
            { id: 33, label: 'Podcasts', icon: 'podcasts', route: '/content/podcasts' }
        ]
    },
    { id: 4, label: 'Contact', icon: 'contact_mail', route: '/contact' },
    { id: 5, label: 'Settings', icon: 'settings', route: '/settings' },
    { id: 6, label: 'Logout', icon: 'logout', route: '/logout' }
]);

profilePicSize = computed(() => this.sideNavCollapsed() ? '50px' : '100px');

}
