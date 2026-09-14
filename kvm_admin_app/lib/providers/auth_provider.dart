import 'package:flutter/foundation.dart';

import '../services/auth_service.dart';

class AuthProvider extends ChangeNotifier {
  final _authService = AuthService();

  bool _isLoggedIn = false;
  bool _checkingSession = true;
  bool _loading = false;
  String? _errorMessage;

  bool get isLoggedIn => _isLoggedIn;
  bool get checkingSession => _checkingSession;
  bool get loading => _loading;
  String? get errorMessage => _errorMessage;

  Future<void> checkSession() async {
    _isLoggedIn = await _authService.isLoggedIn();
    _checkingSession = false;
    notifyListeners();
  }

  Future<bool> login(String email, String password) async {
    _loading = true;
    _errorMessage = null;
    notifyListeners();

    final error = await _authService.login(email: email, password: password);

    _loading = false;
    if (error == null) {
      _isLoggedIn = true;
      notifyListeners();
      return true;
    } else {
      _errorMessage = error;
      notifyListeners();
      return false;
    }
  }

  Future<void> logout() async {
    await _authService.logout();
    _isLoggedIn = false;
    notifyListeners();
  }
}
