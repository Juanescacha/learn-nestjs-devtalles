import { Car } from '../../cars/interfaces/car.interface';
import { v4 as uuid } from 'uuid';

export const CARS_SEED: Car[] = [
  {
    id: uuid(),
    brand: 'Toyota',
    model: 'Corolla',
  },
  {
    id: uuid(),
    brand: 'Honda',
    model: 'Civic',
  },
  {
    id: uuid(),
    brand: 'Chevrolet',
    model: 'Aveo',
  },
  {
    id: uuid(),
    brand: 'Renault',
    model: 'Twingo',
  },
  {
    id: uuid(),
    brand: 'Kia',
    model: 'Picanto',
  },
  {
    id: uuid(),
    brand: 'Chevrolet',
    model: 'Spark',
  },
];
