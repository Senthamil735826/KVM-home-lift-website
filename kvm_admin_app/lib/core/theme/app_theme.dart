import 'package:flutter/material.dart';

/// Brand colors, copied from the website's navy / amber-gold theme
/// (see layout.tsx: bg-slate-950 sidebar + bg-amber-500 active state).
class AppColors {
  AppColors._();

  static const Color navy = Color(0xFF020617); // slate-950
  static const Color navySoft = Color(0xFF0F172A); // slate-900
  static const Color gold = Color(0xFFF59E0B); // amber-500
  static const Color goldDark = Color(0xFFB45309); // amber-700
  static const Color background = Color(0xFFF1F5F9); // slate-100
  static const Color textMuted = Color(0xFF64748B); // slate-500
  static const Color danger = Color(0xFFEF4444);
  static const Color success = Color(0xFF16A34A);
}

class AppTheme {
  AppTheme._();

  static ThemeData get light {
    return ThemeData(
      useMaterial3: true,
      scaffoldBackgroundColor: AppColors.background,
      colorScheme: ColorScheme.fromSeed(
        seedColor: AppColors.gold,
        primary: AppColors.gold,
        secondary: AppColors.navy,
        brightness: Brightness.light,
      ),
      appBarTheme: const AppBarTheme(
        backgroundColor: AppColors.navy,
        foregroundColor: Colors.white,
        elevation: 0,
        centerTitle: false,
      ),
      elevatedButtonTheme: ElevatedButtonThemeData(
        style: ElevatedButton.styleFrom(
          backgroundColor: AppColors.gold,
          foregroundColor: AppColors.navy,
          padding: const EdgeInsets.symmetric(vertical: 16, horizontal: 24),
          shape: RoundedRectangleBorder(
            borderRadius: BorderRadius.circular(12),
          ),
          textStyle: const TextStyle(fontWeight: FontWeight.bold),
        ),
      ),
      inputDecorationTheme: InputDecorationTheme(
        filled: true,
        fillColor: Colors.white,
        border: OutlineInputBorder(
          borderRadius: BorderRadius.circular(12),
          borderSide: BorderSide.none,
        ),
        contentPadding:
            const EdgeInsets.symmetric(horizontal: 16, vertical: 14),
      ),
      cardTheme: CardThemeData(
        elevation: 0,
        color: Colors.white,
        shape: RoundedRectangleBorder(
          borderRadius: BorderRadius.circular(16),
        ),
      ),
    );
  }
}
