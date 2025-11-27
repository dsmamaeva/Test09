export interface Product {
  id: string;
  title: string;
  description: string;
  imageUrl: string;
  category: string;
  features: string[];
}

export enum ViewMode {
  GRID = 'GRID',
  LIST = 'LIST',
  COMPACT = 'COMPACT'
}