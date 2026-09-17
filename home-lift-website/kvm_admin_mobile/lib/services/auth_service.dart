import '../core/network/api_client.dart';
import '../core/storage/storage_service.dart';
import '../models/admin_model.dart';

// ============================================================
// AUTH SERVICE
//
// POST /api/auth/login  → sets kvm_admin_session cookie
// POST /api/auth/logout → clears cookie
//
// On login success, admin info is saved to secure storage
// for fast UI display on next app start.
//
// The cookie itself is stored and managed by the
// PersistCookieJar inside ApiClient.
// ============================================================

class AuthException implements Exception {
  final String message;
  const AuthException(this.message);
  @override
  String toString() => message;
}

class AuthService {
  // ----------------------------------------------------------
  // LOGIN
  // ----------------------------------------------------------
  Future<AdminModel> login({
    required String email,
    required String password,
  }) async {
    try {
      final response = await apiClient.post(
        '/api/auth/login',
        data: {'email': email.trim().toLowerCase(), 'password': password},
      );

      if (response.statusCode == 200) {
        final data = response.data as Map<String, dynamic>;
        if (data['success'] == true) {
          final admin = AdminModel.fromJson(data['admin'] as Map<String, dynamic>);
          await StorageService.saveAdminInfo(
            id:    admin.id,
            name:  admin.name,
            email: admin.email,
          );
          return admin;
        }
        throw AuthException(data['message'] as String? ?? 'Login failed.');
      } else if (response.statusCode == 401 || response.statusCode == 400) {
        final data = response.data as Map<String, dynamic>?;
        throw AuthException(data?['message'] as String? ?? 'Invalid email or password.');
      } else {
        throw AuthException('Unable to login. Please try again.');
      }
    } on AuthException {
      rethrow;
    } catch (e) {
      if (e.toString().contains('SocketException') ||
          e.toString().contains('Connection refused') ||
          e.toString().contains('HandshakeException')) {
        throw const AuthException('Cannot connect to server. Check your network.');
      }
      throw AuthException('Unable to login. Please try again.');
    }
  }

  // ----------------------------------------------------------
  // LOGOUT
  // ----------------------------------------------------------
  Future<void> logout() async {
    try {
      await apiClient.post('/api/auth/logout');
    } catch (_) {
      // Even if logout API fails, proceed with local cleanup.
    }
    // Clear the cookie jar so the session is gone from disk.
    await apiClient.cookieJar.deleteAll();
    // Clear stored admin profile info.
    await StorageService.clearAll();
  }
}
