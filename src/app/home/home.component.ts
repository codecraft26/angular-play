import { Component } from '@angular/core';

@Component({
  selector: 'app-home',
  standalone: true,
  template: `
    <div class="home-container">
      <h1>Welcome to Home Page</h1>
      <p>This is the home page of your Angular application.</p>
      <div class="features">
        <h2>Features:</h2>
        <ul>
          <li>Modern Angular routing</li>
          <li>Standalone components</li>
          <li>TypeScript support</li>
          <li>Responsive design</li>
        </ul>
      </div>
    </div>
  `,
  styles: [`
    .home-container {
      max-width: 800px;
      margin: 0 auto;
      padding: 2rem;
      text-align: center;
    }
    
    h1 {
      color: #1976d2;
      margin-bottom: 1rem;
    }
    
    .features {
      margin-top: 2rem;
      text-align: left;
      background: #f5f5f5;
      padding: 1.5rem;
      border-radius: 8px;
    }
    
    .features h2 {
      color: #333;
      margin-bottom: 1rem;
    }
    
    .features ul {
      list-style-type: disc;
      padding-left: 2rem;
    }
    
    .features li {
      margin-bottom: 0.5rem;
      color: #666;
    }
  `]
})
export class HomeComponent {}
