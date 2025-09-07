import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [FormsModule, CommonModule],
  template: `
    <div class="contact-container">
      <h1>Contact Us</h1>
      <div class="contact-content">
        <div class="contact-info">
          <h2>Get in Touch</h2>
          <div class="info-item">
            <h3>📧 Email</h3>
            <p>contact@example.com</p>
          </div>
          <div class="info-item">
            <h3>📞 Phone</h3>
            <p>+1 (555) 123-4567</p>
          </div>
          <div class="info-item">
            <h3>📍 Address</h3>
            <p>123 Main Street<br>City, State 12345</p>
          </div>
          <div class="info-item">
            <h3>🕒 Hours</h3>
            <p>Monday - Friday: 9:00 AM - 6:00 PM<br>Saturday: 10:00 AM - 4:00 PM</p>
          </div>
        </div>
        
        <div class="contact-form">
          <h2>Send us a Message</h2>
          <form (ngSubmit)="onSubmit()" #contactForm="ngForm">
            <div class="form-group">
              <label for="name">Name *</label>
              <input 
                type="text" 
                id="name" 
                name="name" 
                [(ngModel)]="formData.name" 
                required
                #name="ngModel"
                class="form-control"
                [class.error]="name.invalid && name.touched"
              >
              <div *ngIf="name.invalid && name.touched" class="error-message">
                Name is required
              </div>
            </div>
            
            <div class="form-group">
              <label for="email">Email *</label>
              <input 
                type="email" 
                id="email" 
                name="email" 
                [(ngModel)]="formData.email" 
                required
                email
                #email="ngModel"
                class="form-control"
                [class.error]="email.invalid && email.touched"
              >
              <div *ngIf="email.invalid && email.touched" class="error-message">
                <span *ngIf="email.errors?.['required']">Email is required</span>
                <span *ngIf="email.errors?.['email']">Please enter a valid email</span>
              </div>
            </div>
            
            <div class="form-group">
              <label for="subject">Subject</label>
              <input 
                type="text" 
                id="subject" 
                name="subject" 
                [(ngModel)]="formData.subject"
                class="form-control"
              >
            </div>
            
            <div class="form-group">
              <label for="message">Message *</label>
              <textarea 
                id="message" 
                name="message" 
                [(ngModel)]="formData.message" 
                required
                rows="5"
                #message="ngModel"
                class="form-control"
                [class.error]="message.invalid && message.touched"
              ></textarea>
              <div *ngIf="message.invalid && message.touched" class="error-message">
                Message is required
              </div>
            </div>
            
            <button 
              type="submit" 
              class="submit-btn"
              [disabled]="contactForm.invalid"
            >
              Send Message
            </button>
          </form>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .contact-container {
      max-width: 1200px;
      margin: 0 auto;
      padding: 2rem;
    }
    
    h1 {
      color: #1976d2;
      text-align: center;
      margin-bottom: 2rem;
    }
    
    .contact-content {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 3rem;
    }
    
    .contact-info h2,
    .contact-form h2 {
      color: #333;
      margin-bottom: 1.5rem;
    }
    
    .info-item {
      margin-bottom: 1.5rem;
      padding: 1rem;
      background: #f9f9f9;
      border-radius: 6px;
    }
    
    .info-item h3 {
      color: #1976d2;
      margin-bottom: 0.5rem;
    }
    
    .info-item p {
      color: #666;
      margin: 0;
    }
    
    .form-group {
      margin-bottom: 1.5rem;
    }
    
    .form-group label {
      display: block;
      margin-bottom: 0.5rem;
      color: #333;
      font-weight: 500;
    }
    
    .form-control {
      width: 100%;
      padding: 0.75rem;
      border: 2px solid #ddd;
      border-radius: 4px;
      font-size: 1rem;
      transition: border-color 0.3s;
    }
    
    .form-control:focus {
      outline: none;
      border-color: #1976d2;
    }
    
    .form-control.error {
      border-color: #f44336;
    }
    
    .error-message {
      color: #f44336;
      font-size: 0.875rem;
      margin-top: 0.25rem;
    }
    
    .submit-btn {
      background: #1976d2;
      color: white;
      padding: 0.75rem 2rem;
      border: none;
      border-radius: 4px;
      font-size: 1rem;
      cursor: pointer;
      transition: background-color 0.3s;
    }
    
    .submit-btn:hover:not(:disabled) {
      background: #1565c0;
    }
    
    .submit-btn:disabled {
      background: #ccc;
      cursor: not-allowed;
    }
    
    @media (max-width: 768px) {
      .contact-content {
        grid-template-columns: 1fr;
        gap: 2rem;
      }
    }
  `]
})
export class ContactComponent {
  formData = {
    name: '',
    email: '',
    subject: '',
    message: ''
  };

  onSubmit() {
    if (this.formData.name && this.formData.email && this.formData.message) {
      alert('Thank you for your message! We will get back to you soon.');
      this.formData = { name: '', email: '', subject: '', message: '' };
    }
  }
}
