// ============================================================
// APP CONFIGURATION
// ============================================================
//
// Change kDevBaseUrl to match your local machine IP.
// Change kProdBaseUrl to your production domain when ready.
//
// IMPORTANT: Do NOT use localhost for physical device testing.
//

const String kDevBaseUrl = 'http://192.168.29.90:3000';

// TODO: Replace with production domain when deployed.
const String kProdBaseUrl = 'https://YOUR_PRODUCTION_DOMAIN';

// Switch to kProdBaseUrl for production builds.
const String kBaseUrl = kDevBaseUrl;

// Cookie name used by the Next.js backend.
const String kSessionCookieName = 'kvm_admin_session';

// Request timeout.
const Duration kConnectTimeout = Duration(seconds: 15);
const Duration kReceiveTimeout = Duration(seconds: 30);
