import { createClient as createSupabaseClient } from '@supabase/supabase-js';

let supabase: ReturnType<typeof createSupabaseClient>;

export const createClient = () => {
	if (!supabase) {
		supabase = createSupabaseClient(
			process.env.NEXT_PUBLIC_SUPABASE_URL!,
			process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
			{
				auth: {
					persistSession: false,
					autoRefreshToken: false,
					detectSessionInUrl: false,
				},
			},
		);
	}

	return supabase;
};
