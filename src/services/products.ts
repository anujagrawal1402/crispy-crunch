import { supabase } from '../lib/supabase';

export interface DbProduct {
  id: string;
  name: string;
  grade: string;
  slug: string;
  short_description: string;
  description: string;
  main_image: string | null;
  gallery: string[] | null;
  video_url: string | null;
  b2b_price: number | null;
  b2c_price: number | null;
  b2c_pack_size: string | null;
  b2b_minimum_order: number | null;
  is_active: boolean;
  sort_order: number;
  created_at: string;
  updated_at: string;
}

// This is the future database-connected service layer.
// Currently, the application uses local data from /src/data/products.ts to prevent breaking the UI.
// This will be integrated in a later step.

export async function getProducts() {
  const { data, error } = await supabase
    .from('products')
    .select('*')
    .order('sort_order', { ascending: true });
    
  if (error) throw error;
  return data as DbProduct[];
}

export async function getActiveProducts() {
  const { data, error } = await supabase
    .from('products')
    .select('*')
    .eq('is_active', true)
    .order('sort_order', { ascending: true });
    
  if (error) throw error;
  return data as DbProduct[];
}

export async function getProductBySlug(slug: string) {
  const { data, error } = await supabase
    .from('products')
    .select('*')
    .eq('slug', slug)
    .single();
    
  if (error) throw error;
  return data as DbProduct;
}

export async function updateProduct(id: string, updates: Partial<Omit<DbProduct, 'id' | 'created_at' | 'updated_at'>>) {
  const { data, error } = await supabase
    .from('products')
    .update(updates)
    .eq('id', id)
    .select()
    .single();

  if (error) throw error;
  return data as DbProduct;
}

export async function addProduct(product: Omit<DbProduct, 'id' | 'created_at' | 'updated_at'>) {
  const { data, error } = await supabase
    .from('products')
    .insert(product)
    .select()
    .single();

  if (error) throw error;
  return data as DbProduct;
}

export async function toggleProductStatus(id: string, isActive: boolean) {
  const { data, error } = await supabase
    .from('products')
    .update({ is_active: isActive })
    .eq('id', id)
    .select()
    .single();

  if (error) throw error;
  return data as DbProduct;
}

import { Product } from '../data/products';

export function mapDbProductToLocal(dbProduct: DbProduct): Product {
  return {
    id: dbProduct.slug, // The URL uses slug.
    db_id: dbProduct.id,
    name: dbProduct.name,
    grade: dbProduct.grade,
    shortDescription: dbProduct.short_description,
    description: dbProduct.description,
    image: dbProduct.main_image || '',
    gallery: dbProduct.gallery || [dbProduct.main_image || ''],
    video: dbProduct.video_url,
    b2bPrice: dbProduct.b2b_price ? dbProduct.b2b_price.toString() : null,
    b2cPrice: dbProduct.b2c_price ? dbProduct.b2c_price.toString() : null,
    b2cPackSize: dbProduct.b2c_pack_size || '250g',
    b2bMinimumOrder: dbProduct.b2b_minimum_order ? dbProduct.b2b_minimum_order.toString() : '500',
    isActive: dbProduct.is_active,
  };
}
