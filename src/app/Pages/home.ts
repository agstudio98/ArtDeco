import { Component } from '@angular/core';
import { MainHome } from './home/main';
import { WhoHome } from './home/who';
import { SlogansHome } from './home/slogans';
import { TimelineHome } from './home/timeline';
import { TopHome } from './home/top';
import { EventsHome } from './home/events';
import { PaysHome } from './home/pays';
import { CarrouselHome } from './home/carrousel';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [
    MainHome, 
    WhoHome, 
    SlogansHome, 
    TimelineHome, 
    TopHome, 
    EventsHome, 
    PaysHome, 
    CarrouselHome
  ],
  template: `
    <div class="space-y-0 overflow-hidden">
      <app-home-main id="main"></app-home-main>
      <app-home-who id="who"></app-home-who>
      <app-home-slogans id="slogans"></app-home-slogans>
      <app-home-timeline id="timeline"></app-home-timeline>
      <app-home-top id="top"></app-home-top>
      <app-home-events id="events"></app-home-events>
      <app-home-pays id="pays"></app-home-pays>
      <app-home-carrousel id="carrousel"></app-home-carrousel>
    </div>
  `
})
export class Home {}
