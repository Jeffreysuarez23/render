// Configuración central de Supabase
const SUPABASE_URL = 'https://ikyysuqjldgevwoigpzd.supabase.co';
// IMPORTANTE: Esta llave parece ser de Stripe. 
// La de Supabase es un JWT muy largo que empieza por 'eyJ...'
const SUPABASE_KEY = 'sb_publishable__0es2RcEpm2_iwBtM6Ayjw_EUU5jRzG'; 

const supabaseClient = window.supabase.createClient(SUPABASE_URL, SUPABASE_KEY);
