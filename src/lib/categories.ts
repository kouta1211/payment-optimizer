import { supabase } from '@/lib/supabase';
import type { Category } from '@/types/category';

// 一覧取得
export async function fetchCategories(): Promise<Category[]> {
  const { data, error } = await supabase
    .from('categories')
    .select('*')
    .order('name');

  if (error) throw error;
  return data;
}

// 新規登録
export async function createCategory(input: { userId: string; name: string }) {
  const { error } = await supabase.from('categories').insert({
    user_id: input.userId,
    name: input.name,
  });

  if (error) throw error;
}

export async function deleteCategory(id: string) {
  const { error } = await supabase.from('categories').delete().eq('id', id);

  if (error) throw error;
}
