import 'package:shared_preferences/shared_preferences.dart';

import '../core/constants/api_constants.dart';
import 'api_client.dart';

/// Handles login / logout.
///
/// ASSUMPTION FLAGGED:
/// admin/login/page.tsx was not in the files you gave me, so the
/// request body field names below ("email", "password") are a
/// best guess based on common patterns. If your real login form
/// uses different field names (e.g. "username"), open this file
/// and adjust the body map in [login].
class AuthService {
  static const _loggedInKey = 'kvm_logged_in';

  final _dio = ApiClient.instance.dio;

  Future<bool> isLoggedIn() async {
    final prefs = await SharedPreferences.getInstance();
    return prefs.getBool(_loggedInKey) ?? false;
  }

  Future<String?> login({
    required String email,
    required String password,
  }) async {
    try {
      final response = await _dio.post(
        ApiConstants.login,
        data: {
          'email': email,
          'password': password,
        },
      );

      if (response.statusCode == 200) {
        final prefs = await SharedPreferences.getInstance();
        await prefs.setBool(_loggedInKey, true);
        return null; // null = success, no error
      }

      final data = response.data;
      if (data is Map && data['message'] is String) {
        return data['message'] as String;
      }
      return 'Login failed. Please check your credentials.';
    } catch (e) {
      return 'Could not reach the server. Check the API base URL in '
          'lib/core/constants/api_constants.dart.';
    }
  }

  Future<void> logout() async {
    try {
      await _dio.post(ApiConstants.logout);
    } catch (_) {
      // Even if the network call fails, clear local session below.
    }
    await ApiClient.instance.clearSession();
    final prefs = await SharedPreferences.getInstance();
    await prefs.setBool(_loggedInKey, false);
  }
}
