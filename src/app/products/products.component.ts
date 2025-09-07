import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

interface Product {
  id: number;
  name: string;
  description: string;
  price: number;
  image: string;
  category: string;
}

@Component({
  selector: 'app-products',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './products.component.html',
  styleUrl: './products.component.css'
})
export class ProductsComponent {
  selectedCategory = 'All';
  
  categories = ['All', 'Electronics', 'Clothing', 'Books', 'Home & Garden'];
  
  products: Product[] = [
    {
      id: 1,
      name: 'Smartphone',
      description: 'Latest smartphone with advanced features and high-quality camera.',
      price: 699,
      image: 'smartphone.jpg',
      category: 'Electronics'
    },
    {
      id: 2,
      name: 'Laptop',
      description: 'High-performance laptop perfect for work and gaming.',
      price: 1299,
      image: 'laptop.jpg',
      category: 'Electronics'
    },
    {
      id: 3,
      name: 'T-Shirt',
      description: 'Comfortable cotton t-shirt in various colors and sizes.',
      price: 25,
      image: 'tshirt.jpg',
      category: 'Clothing'
    },
    {
      id: 4,
      name: 'Programming Book',
      description: 'Comprehensive guide to modern web development practices.',
      price: 45,
      image: 'book.jpg',
      category: 'Books'
    },
    {
      id: 5,
      name: 'Garden Tools',
      description: 'Complete set of gardening tools for your backyard.',
      price: 89,
      image: 'tools.jpg',
      category: 'Home & Garden'
    },
    {
      id: 6,
      name: 'Headphones',
      description: 'Wireless noise-canceling headphones with premium sound quality.',
      price: 199,
      image: 'headphones.jpg',
      category: 'Electronics'
    },
    {
      id: 7,
      name: 'Jeans',
      description: 'Classic denim jeans with modern fit and style.',
      price: 65,
      image: 'jeans.jpg',
      category: 'Clothing'
    },
    {
      id: 8,
      name: 'Cookbook',
      description: 'Collection of delicious recipes from around the world.',
      price: 32,
      image: 'cookbook.jpg',
      category: 'Books'
    }
  ];
  
  get filteredProducts(): Product[] {
    if (this.selectedCategory === 'All') {
      return this.products;
    }
    return this.products.filter(product => product.category === this.selectedCategory);
  }
  
  filterByCategory(category: string) {
    this.selectedCategory = category;
  }
  
  addToCart(product: Product) {
    alert(`Added "${product.name}" to cart!`);
  }
}