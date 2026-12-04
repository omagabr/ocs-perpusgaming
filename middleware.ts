import { createServerClient } from '@supabase/ssr';
import { NextResponse, type NextRequest } from 'next/server';

export async function middleware(req: NextRequest) {
  let res = NextResponse.next({ request: req });
  const sb = createServerClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!, {
    cookies: {
      getAll: () => req.cookies.getAll(),
      setAll: (list) => {
        list.forEach(({ name, value }) => req.cookies.set(name, value));
        res = NextResponse.next({ request: req });
        list.forEach(({ name, value, options }) => res.cookies.set(name, value, options));
      },
    },
  });
  const p = req.nextUrl.pathname;
  const go = (to: string) => NextResponse.redirect(new URL(to, req.url));
  const { data: { user } } = await sb.auth.getUser();
  if (!user) return go(p.startsWith('/admin') ? '/masuk/admin' : '/masuk');
  const { data: u } = await sb.from('users').select('role').eq('id', user.id).single();
  const admin = u?.role === 'admin';
  if (p.startsWith('/admin') && !admin) return go('/pembaca');
  if (p.startsWith('/pembaca') && admin) return go('/admin');
  if (admin && p !== '/admin/ganti-sandi') {
    const { data: a } = await sb.from('admins').select('must_change_password').eq('user_id', user.id).single();
    if (a?.must_change_password) return go('/admin/ganti-sandi');
  }
  return res;
}
export const config = { matcher: ['/admin/:path*', '/pembaca/:path*'] };
