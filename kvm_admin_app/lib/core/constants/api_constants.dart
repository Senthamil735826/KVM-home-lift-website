/// ================================================================
/// EDIT THIS FILE FIRST — before running the app.
/// ================================================================
///
/// The website is not deployed yet, so this points at localhost.
/// Once KVM Home Lift's admin site is live, change [baseUrl] below
/// to the real domain, e.g. "https://kvmhomelift.com".
///
/// Notes on the localhost value:
/// - Android emulator can't see your computer as "localhost" —
///   it must use 10.0.2.2, which is what's set below.
/// - A real Android/iOS phone on the same Wi-Fi needs your
///   computer's LAN IP instead, e.g. "http://192.168.1.5:3000".
/// - iOS simulator can use "http://localhost:3000" directly.
class ApiConstants {
  ApiConstants._();

  /// Base URL of the Next.js site that hosts /api/... routes.
  static const String baseUrl = "http://10.0.2.2:3000";

  // ---- Auth ----
  static const String login = "/api/auth/login";
  static const String logout = "/api/auth/logout";

  // ---- Enquiries (confirmed from admin/enquiries/page.tsx) ----
  static const String enquiries = "/api/enquiries";

  // ---- Products (confirmed GET from Products.tsx) ----
  static const String products = "/api/products";

  // ---- Projects (confirmed GET from Projects.tsx) ----
  static const String projects = "/api/projects";
}
