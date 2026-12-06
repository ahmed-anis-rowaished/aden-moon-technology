import { createClient } from 'https://esm.sh/@supabase/supabase-js@2.74.0';

Deno.serve(async (req) => {
  try {
    const supabaseUrl = Deno.env.get('SUPABASE_URL')!;
    const supabaseServiceRoleKey = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!;

    const supabaseAdmin = createClient(supabaseUrl, supabaseServiceRoleKey, {
      auth: {
        autoRefreshToken: false,
        persistSession: false
      }
    });

    const users = [
      {
        email: 'adentechnology00@gmail.com',
        password: 'Aa@10203040'
      },
      {
        email: 'adentechnology11@gmail.com',
        password: '@Aa10203040'
      }
    ];

    const results = [];

    for (const user of users) {
      // Create user with auto-confirm
      const { data: authData, error: authError } = await supabaseAdmin.auth.admin.createUser({
        email: user.email,
        password: user.password,
        email_confirm: true
      });

      if (authError) {
        console.error(`Error creating user ${user.email}:`, authError);
        results.push({ email: user.email, success: false, error: authError.message });
        continue;
      }

      // Add admin role
      const { error: roleError } = await supabaseAdmin
        .from('user_roles')
        .insert({
          user_id: authData.user.id,
          role: 'admin'
        });

      if (roleError) {
        console.error(`Error adding admin role for ${user.email}:`, roleError);
        results.push({ 
          email: user.email, 
          success: false, 
          error: `User created but role assignment failed: ${roleError.message}` 
        });
      } else {
        results.push({ email: user.email, success: true });
      }
    }

    return new Response(JSON.stringify({ results }), {
      headers: { 'Content-Type': 'application/json' },
      status: 200
    });

  } catch (error) {
    console.error('Error:', error);
    return new Response(JSON.stringify({ error: error.message }), {
      headers: { 'Content-Type': 'application/json' },
      status: 500
    });
  }
});
