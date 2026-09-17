import 'package:flutter_secure_storage/flutter_secure_storage.dart';

// ============================================================
// STORAGE SERVICE
//
// Uses flutter_secure_storage to persist admin profile info
// across app restarts.
//
// NOTE: The actual session cookie (kvm_admin_session) is
// managed by the cookie jar (PersistCookieJar), NOT stored
// here. This storage only keeps the admin display info so
// the UI can show name/email without an extra API call.
//
// NEVER stored: passwords, session cookie values, DB creds.
// ============================================================

const _kAdminId    = 'admin_id';
const _kAdminName  = 'admin_name';
const _kAdminEmail = 'admin_email';
const _kIsLoggedIn = 'is_logged_in';

class StorageService {
  static const _storage = FlutterSecureStorage(
    aOptions: AndroidOptions(encryptedSharedPreferences: true),
  );

  // ----------------------------------------------------------
  // SAVE admin profile after successful login
  // ----------------------------------------------------------
  static Future<void> saveAdminInfo({
    required int id,
    required String name,
    required String email,
  }) async {
    await Future.wait([
      _storage.write(key: _kAdminId,    value: id.toString()),
      _storage.write(key: _kAdminName,  value: name),
      _storage.write(key: _kAdminEmail, value: email),
      _storage.write(key: _kIsLoggedIn, value: 'true'),
    ]);
  }

  // ----------------------------------------------------------
  // READ admin profile (for fast UI display without API call)
  // ----------------------------------------------------------
  static Future<Map<String, String?>> readAdminInfo() async {
    final results = await Future.wait([
      _storage.read(key: _kAdminId),
      _storage.read(key: _kAdminName),
      _storage.read(key: _kAdminEmail),
      _storage.read(key: _kIsLoggedIn),
    ]);
    return {
      'id':         results[0],
      'name':       results[1],
      'email':      results[2],
      'isLoggedIn': results[3],
    };
  }

  // ----------------------------------------------------------
  // CHECK if user was previously logged in
  // (Used at app startup before verifying cookie with server)
  // ----------------------------------------------------------
  static Future<bool> isLoggedIn() async {
    final value = await _storage.read(key: _kIsLoggedIn);
    return value == 'true';
  }

  // ----------------------------------------------------------
  // CLEAR all admin data on logout
  // ----------------------------------------------------------
  static Future<void> clearAll() async {
    await _storage.deleteAll();
  }
}
