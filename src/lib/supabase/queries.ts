import { createClient } from './server';

export async function getProducts(): Promise<any[]> {
  const supabase = await createClient();
  const { data: products, error } = await supabase
    .from('products')
    .select('*, categories(*)')
    .order('created_at', { ascending: false });

  if (error) {
    console.error('Error fetching products:', JSON.stringify(error, null, 2));
    return [];
  }

  return (products || []) as any;
}

export async function getFeaturedProducts(): Promise<any[]> {
  const supabase = await createClient();
  const { data: products, error } = await supabase
    .from('products')
    .select('*, categories(*)')
    .order('created_at', { ascending: false })
    .limit(6);

  if (error) {
    console.error('Error fetching featured products:', JSON.stringify(error, null, 2));
    return [];
  }

  return (products || []) as any;
}

export async function getProductBySlug(slug: string): Promise<any> {
  const supabase: any = await createClient();
  const decoded = decodeURIComponent(slug);

  // Try direct match first
  const { data: product } = await supabase
    .from('products')
    .select('*, categories(*)')
    .eq('slug', decoded)
    .single();

  if (product) return product;

  // Try encoded/raw slug match
  if (decoded !== slug) {
    const { data: rawProduct } = await supabase
      .from('products')
      .select('*, categories(*)')
      .eq('slug', slug)
      .single();
    if (rawProduct) return rawProduct;
  }

  // Fallback: match without dashes/accents
  const { data: allProducts } = await supabase
    .from('products')
    .select('*, categories(*)')
    .limit(50);

  if (allProducts) {
    const normalize = (s: string) =>
      decodeURIComponent(s)
        .toLowerCase()
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '')
        .replace(/[^a-z0-9]/g, '');

    const target = normalize(slug);
    const matched = allProducts.find((p: any) => normalize(p.slug || p.name) === target);
    if (matched) return matched;
  }

  return null;
}

export async function getCategories(): Promise<any[]> {
  const supabase = await createClient();
  const { data: categories, error } = await supabase
    .from('categories')
    .select('*')
    .order('name');

  if (error) {
    console.error('Error fetching categories:', JSON.stringify(error, null, 2));
    return [];
  }

  return (categories || []) as any;
}

export async function getOrders(): Promise<any[]> {
  const supabase = await createClient();
  const { data: orders, error } = await supabase
    .from('orders')
    .select('*, order_items(*, products(name))')
    .order('created_at', { ascending: false });

  if (error) {
    console.error('Error fetching orders:', JSON.stringify(error, null, 2));
    return [];
  }

  return (orders || []) as any;
}
