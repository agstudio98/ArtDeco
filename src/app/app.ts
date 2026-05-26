import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Navbar } from './component/Navbar';
import { Footer } from './component/Footer';
import { Soporte } from './component/Soporte';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Navbar, Footer, Soporte],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('ArtDeco');
}
