import type { ComponentType } from 'react';

export type BlockWidth = 'full' | 'contained' | 'compact';

export interface BlockEntry {
  id: string;
  number: number;
  title: string;
  description: string;
  variant: string;
  tags: string[];
  width: BlockWidth;
  component: ComponentType;
  code: string;
}

export interface BlockCatalogItem {
  id: string;
  number: number;
  categoryId: string;
  category: string;
  categoryPath: string;
  title: string;
  description: string;
  variant: string;
  tags: string[];
}
