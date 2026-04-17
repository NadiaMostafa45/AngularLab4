import { Component, signal } from '@angular/core';
import { RouterLinkActive,RouterLink, RouterOutlet } from '@angular/router';
import { Courses } from './components/courses/courses';
@Component({
  selector: 'app-root',
  imports: [RouterOutlet,
        RouterLink,        
    RouterLinkActive    
  ],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('my-project');
}
