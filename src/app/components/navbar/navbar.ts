import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';

@Component({
  selector: 'app-navbar',
  imports: [RouterLink, RouterLinkActive],
  templateUrl: './navbar.html',
  styles: `
    a {
      cursor: pointer;
    }
    a:hover {
      text-decoration: underline;
    }
    .active {
      color: #341162;
      font-weight: bold;
    } 
  `
})
export class Navbar { }
