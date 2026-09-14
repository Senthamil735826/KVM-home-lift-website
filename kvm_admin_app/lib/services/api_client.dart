import 'package:dio/dio.dart';
import 'package:dio_cookie_manager/dio_cookie_manager.dart';
import 'package:cookie_jar/cookie_jar.dart';

import '../core/constants/api_constants.dart';

/// Single shared HTTP client for the whole app.
///
/// WHY A COOKIE JAR:
/// The website logs in with `fetch(..., { credentials: "include" })`,
/// meaning the server sets a session cookie and the browser sends it
/// back automatically on every request. Flutter has no browser, so
/// we use a CookieJar to do the same job — it stores the cookie the
/// server sends after login and attaches it to every request after.
class ApiClient {
  ApiClient._internal() {
    _dio = Dio(
      BaseOptions(
        baseUrl: ApiConstants.baseUrl,
        connectTimeout: const Duration(seconds: 15),
        receiveTimeout: const Duration(seconds: 15),
        headers: {
          'Accept': 'application/json',
          'Content-Type': 'application/json',
        },
        validateStatus: (status) => status != null && status < 500,
      ),
    );
    _cookieJar = CookieJar();
    _dio.interceptors.add(CookieManager(_cookieJar));
  }

  static final ApiClient instance = ApiClient._internal();

  late final Dio _dio;
  late final CookieJar _cookieJar;

  Dio get dio => _dio;

  Future<void> clearSession() async {
    _cookieJar.deleteAll();
  }
}
