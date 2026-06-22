import { Injectable } from '@angular/core';
import { Product } from '../models/product';

@Injectable({
  providedIn: 'root'
})
export class ProductService {

  products: Product[] = [
    {
      id: 1,
      name: 'Smartphone',
      price: 24999,
      category: 'Electronics',
      image: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9',
      description: 'Latest smartphone'
    },
    {
      id: 2,
      name: 'Headphones',
      price: 1999,
      category: 'Electronics',
      image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e',
      description: 'Wireless headphones'
    }
  ];

  getProducts() {
    return this.products;
  }
}