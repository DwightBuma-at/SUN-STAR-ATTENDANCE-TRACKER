// Define Supabase Configuration
const SUPABASE_URL = 'https://bdoyixorzriyzengzjkd.supabase.co';
const SUPABASE_ANON_KEY = 'sb_publishable_YkJiByiGkU-O85mzYbBVgQ_9NePxO06';

// Initialize the Supabase Client
// We attach it to the window object so all other scripts can access it easily via window.supabaseClient
const supabaseClient = supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
window.supabaseClient = supabaseClient;

console.log('Supabase client successfully initialized with Project ID: bdoyixorzriyzengzjkd');

// --- Centralized Error Handling for DB Operations ---
function handleSupabaseError(error, contextAction) {
  console.error(`Supabase Error during ${contextAction}:`, error.message, error.details);

  // Provide user feedback if a toast function exists in the current page
  if (typeof showToast === 'function') {
    showToast(`Database error: ${error.message}`, 'error');
  }
}

// --- Global Route Guard Protection ---
(function () {
  const path = window.location.pathname.toLowerCase();

  // Identify page types
  const isLoginPage = path.endsWith('index.html') || path.endsWith('/');
  const isAdminPage = path.includes('admin') ||
    path.includes('reports.html') ||
    path.includes('employee-management.html') ||
    path.includes('attendance-monitoring.html') ||
    path.includes('settings.html');
  const isEmployeePage = path.includes('employee-clock.html');

  // Read active sessions
  const adminProfileStr = localStorage.getItem('ssd_admin_profile');
  const empProfileId = localStorage.getItem('empProfileId');

  // 1. Prevent unauthorized access to Admin Pages
  if (isAdminPage && !adminProfileStr) {
    window.location.href = 'index.html';
    return;
  }

  // 2. Prevent unauthorized access to Employee Pages
  if (isEmployeePage && !empProfileId) {
    window.location.href = 'index.html';
    return;
  }

  // 3. Prevent logged-in users from seeing the Login Page again
  if (isLoginPage) {
    if (adminProfileStr) {
      try {
        const role = JSON.parse(adminProfileStr).role;
        window.location.href = role === 'Super Admin' ? 'superadmin-dashboard.html' : 'admin-dashboard.html';
      } catch (e) {
        // Malformed JSON, do nothing and let them login again
      }
    } else if (empProfileId) {
      window.location.href = 'employee-clock.html';
    }
  }
})();
