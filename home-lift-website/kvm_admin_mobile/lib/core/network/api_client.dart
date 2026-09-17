import 'dart:io';
import 'package:dio/dio.dart';
import 'package:dio_cookie_manager/dio_cookie_manager.dart';
import 'package:cookie_jar/cookie_jar.dart';
import 'package:path_provider/path_provider.dart';
import '../config/app_config.dart';

// ============================================================
// API CLIENT
//
// Single, shared Dio instance for the entire app.
//
// COOKIE SESSION:
//   The Next.js backend authenticates via the HTTP-only
//   cookie `kvm_admin_session`. Dio + PersistCookieJar
//   automatically:
//     - Stores the cookie on login
//     - Sends it with every subsequent request
//     - Persists it across app restarts (on-disk storage)
//
// 401 HANDLING:
//   The interceptor catches 401 responses and fires the
//   [onUnauthorized] callback. The auth provider listens to
//   this callback and redirects to Login.
//
// ============================================================

typedef UnauthorizedCallback = void Function();

class ApiClient {
  ApiClient._internal();

  static final ApiClient _instance = ApiClient._internal();
  factory ApiClient() => _instance;

  late final Dio _dio;
  late final PersistCookieJar _cookieJar;
  bool _initialized = false;

  UnauthorizedCallback? onUnauthorized;

  // ----------------------------------------------------------
  // INIT — must be called once at app startup (in main)
  // ----------------------------------------------------------
  Future<void> init() async {
    if (_initialized) return;
    _initialized = true;

    final dir = await getApplicationDocumentsDirectory();
    final cookiePath = '${dir.path}/.cookies';
    await Directory(cookiePath).create(recursive: true);

    _cookieJar = PersistCookieJar(
      storage: FileStorage(cookiePath),
      ignoreExpires: false,
    );

    _dio = Dio(BaseOptions(
      baseUrl: kBaseUrl,
      connectTimeout: kConnectTimeout,
      receiveTimeout: kReceiveTimeout,
      headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json',
      },
      validateStatus: (status) => status != null && status < 600,
    ));

    _dio.interceptors.add(CookieManager(_cookieJar));
    _dio.interceptors.add(_AuthInterceptor(this));
  }

  // ----------------------------------------------------------
  // COOKIE JAR — accessible for clearing on logout
  // ----------------------------------------------------------
  PersistCookieJar get cookieJar => _cookieJar;

  // ----------------------------------------------------------
  // HTTP METHODS
  // ----------------------------------------------------------

  Future<Response> get(String path, {Map<String, dynamic>? queryParams}) {
    return _dio.get(path, queryParameters: queryParams);
  }

  Future<Response> post(String path, {dynamic data}) {
    return _dio.post(path, data: data);
  }

  Future<Response> put(String path, {dynamic data}) {
    return _dio.put(path, data: data);
  }

  Future<Response> patch(String path, {dynamic data}) {
    return _dio.patch(path, data: data);
  }

  Future<Response> delete(String path, {Map<String, dynamic>? queryParams}) {
    return _dio.delete(path, queryParameters: queryParams);
  }
}

// ============================================================
// 401 INTERCEPTOR
// ============================================================

class _AuthInterceptor extends Interceptor {
  final ApiClient _client;
  _AuthInterceptor(this._client);

  @override
  void onResponse(Response response, ResponseInterceptorHandler handler) {
    if (response.statusCode == 401) {
      _client.onUnauthorized?.call();
    }
    handler.next(response);
  }

  @override
  void onError(DioException err, ErrorInterceptorHandler handler) {
    if (err.response?.statusCode == 401) {
      _client.onUnauthorized?.call();
    }
    handler.next(err);
  }
}

// ============================================================
// SINGLETON INSTANCE
// ============================================================

final apiClient = ApiClient();
