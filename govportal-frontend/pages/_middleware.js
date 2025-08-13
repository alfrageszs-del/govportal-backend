import { supabase } from '../lib/supabaseClient'

export async function middleware(req) {
  const { data: { user } } = await supabase.auth.getUser()
  const { data } = await supabase
    .from('users')
    .select('role')
    .eq('id', user.id)
    .single()

  // Пример: запрет доступа к /acts-gov не прокурорам
  if (req.nextUrl.pathname === '/acts-gov' && data.role !== 'prosecutor') {
    return new Response('Доступ запрещён', { status: 403 })
  }
}