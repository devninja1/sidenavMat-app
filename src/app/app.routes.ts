import { Routes } from '@angular/router';
import { LogoutComponent } from './pages/logout/logout.component/logout.component';
import { AboutComponent } from './pages/about/about.component/about.component';
import { DasboardComponent } from './pages/dasboard/dasboard.component/dasboard.component';
import { SettingsComponent } from './pages/settings/settings.component/settings.component';
import { ContactComponent } from './pages/contact/contact.component/contact.component';
import { VideoComponent } from './pages/content/video.component/video.component';

export const routes: Routes = [
  { path: 'home', component: DasboardComponent },
  { path: 'about', component: AboutComponent },
  { path: 'content', component: VideoComponent,
    children: [
      { path: 'videos', component: VideoComponent },
      { path: 'articles', component: VideoComponent },
      { path: 'podcasts', component: VideoComponent }
    ]
   },
  { path: 'contact', component: ContactComponent },
  { path: 'settings', component: SettingsComponent },
  { path: 'logout', component: LogoutComponent },
  // { path: 'content/videos', component: VideoComponent },
  // { path: 'content/articles', component: VideoComponent },
  // { path: 'content/podcasts', component: VideoComponent },
  { path: '', redirectTo: '/home', pathMatch: 'full' },

  
];
  