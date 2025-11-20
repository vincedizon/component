import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Header } from './header/header';
import { Footer } from './footer/footer';  // <-- import Footer here

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, Header, Footer],  // <-- add Footer here
  templateUrl: './app.html',
  styleUrls: ['./app.css']
})
export class AppComponent {}
