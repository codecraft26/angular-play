import { Component } from '@angular/core';

@Component({
  selector: 'app-about',
  standalone: true,
  template: `
    <div class="about-container">
      <h1>About Us</h1>
      <div class="content">
        <div class="section">
          <h2>Our Mission</h2>
          <p>We are dedicated to creating amazing web applications using the latest technologies and best practices.</p>
        </div>
        
        <div class="section">
          <h2>Our Team</h2>
          <div class="team-grid">
            <div class="team-member">
              <h3>John Doe</h3>
              <p>Lead Developer</p>
            </div>
            <div class="team-member">
              <h3>Jane Smith</h3>
              <p>UI/UX Designer</p>
            </div>
            <div class="team-member">
              <h3>Mike Johnson</h3>
              <p>Backend Developer</p>
            </div>
          </div>
        </div>
        
        <div class="section">
          <h2>Our Values</h2>
          <ul>
            <li>Innovation</li>
            <li>Quality</li>
            <li>Customer Focus</li>
            <li>Continuous Learning</li>
          </ul>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .about-container {
      max-width: 1000px;
      margin: 0 auto;
      padding: 2rem;
    }
    
    h1 {
      color: #1976d2;
      text-align: center;
      margin-bottom: 2rem;
    }
    
    .content {
      display: flex;
      flex-direction: column;
      gap: 2rem;
    }
    
    .section {
      background: #f9f9f9;
      padding: 1.5rem;
      border-radius: 8px;
      border-left: 4px solid #1976d2;
    }
    
    .section h2 {
      color: #333;
      margin-bottom: 1rem;
    }
    
    .team-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
      gap: 1rem;
      margin-top: 1rem;
    }
    
    .team-member {
      background: white;
      padding: 1rem;
      border-radius: 6px;
      text-align: center;
      box-shadow: 0 2px 4px rgba(0,0,0,0.1);
    }
    
    .team-member h3 {
      color: #1976d2;
      margin-bottom: 0.5rem;
    }
    
    .team-member p {
      color: #666;
      font-size: 0.9rem;
    }
    
    .section ul {
      list-style-type: none;
      padding: 0;
    }
    
    .section li {
      padding: 0.5rem 0;
      border-bottom: 1px solid #eee;
    }
    
    .section li:before {
      content: "✓ ";
      color: #4caf50;
      font-weight: bold;
    }
  `]
})
export class AboutComponent {}
