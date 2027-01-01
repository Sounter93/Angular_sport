import { Component } from '@angular/core';
import { Title } from '@angular/platform-browser';
import { NavigationEnd, Router, RouterOutlet } from '@angular/router';
import { filter } from 'rxjs';
import { Navbar } from './components/navbar/navbar';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Navbar],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  constructor(router: Router, title: Title) {
    router.events.pipe(filter(event => event instanceof NavigationEnd)).subscribe(() => {
      const pageTitle = router.routerState.snapshot.root.firstChild?.data['title'];
      title.setTitle(`${pageTitle} – Planer treningów`);
    });
  }
}