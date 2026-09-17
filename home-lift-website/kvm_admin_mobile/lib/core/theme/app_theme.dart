import 'package:flutter/material.dart';

// ============================================================
// KVM HOME LIFT — APP THEME
//
// Branding:
//   Primary background : White
//   Dark navy text     : #0F172A (slate-950)
//   Accent amber/gold  : #F59E0B (amber-500)
//   Light gray borders : #E2E8F0 (slate-200)
//   Subtle shadow      : standard Material shadow
//   Cards              : rounded, white, subtle shadow
//
// ============================================================

class AppColors {
  AppColors._();

  static const Color background   = Color(0xFFF8FAFC); // slate-50
  static const Color surface      = Color(0xFFFFFFFF); // white
  static const Color navy         = Color(0xFF0F172A); // slate-950
  static const Color navyMid      = Color(0xFF1E293B); // slate-800
  static const Color navyLight    = Color(0xFF334155); // slate-700
  static const Color amber        = Color(0xFFF59E0B); // amber-500
  static const Color amberLight   = Color(0xFFFFF7ED); // amber-50
  static const Color border       = Color(0xFFE2E8F0); // slate-200
  static const Color borderLight  = Color(0xFFF1F5F9); // slate-100
  static const Color textPrimary  = Color(0xFF0F172A); // slate-950
  static const Color textSecondary= Color(0xFF64748B); // slate-500
  static const Color textMuted    = Color(0xFF94A3B8); // slate-400
  static const Color error        = Color(0xFFEF4444); // red-500
  static const Color errorLight   = Color(0xFFFEF2F2); // red-50
  static const Color success      = Color(0xFF10B981); // emerald-500
  static const Color successLight = Color(0xFFECFDF5); // emerald-50
  static const Color warning      = Color(0xFFF59E0B); // amber-500
  static const Color warningLight = Color(0xFFFFFBEB); // amber-50
  static const Color info         = Color(0xFF3B82F6); // blue-500
  static const Color infoLight    = Color(0xFFEFF6FF); // blue-50

  // Status badge colours
  static const Color statusNew          = Color(0xFF3B82F6);
  static const Color statusNewBg        = Color(0xFFEFF6FF);
  static const Color statusContacted    = Color(0xFFF59E0B);
  static const Color statusContactedBg  = Color(0xFFFFFBEB);
  static const Color statusSiteVisit    = Color(0xFF8B5CF6);
  static const Color statusSiteVisitBg  = Color(0xFFF5F3FF);
  static const Color statusCompleted    = Color(0xFF10B981);
  static const Color statusCompletedBg  = Color(0xFFECFDF5);
  static const Color statusActive       = Color(0xFF10B981);
  static const Color statusActiveBg     = Color(0xFFECFDF5);
  static const Color statusInactive     = Color(0xFF94A3B8);
  static const Color statusInactiveBg   = Color(0xFFF1F5F9);
  static const Color statusOngoing      = Color(0xFFF59E0B);
  static const Color statusOngoingBg    = Color(0xFFFFFBEB);
}

class AppTheme {
  AppTheme._();

  static ThemeData get theme {
    return ThemeData(
      useMaterial3: true,
      fontFamily: 'Roboto',
      colorScheme: ColorScheme.fromSeed(
        seedColor: AppColors.amber,
        brightness: Brightness.light,
        surface: AppColors.surface,
      ).copyWith(
        primary: AppColors.amber,
        onPrimary: AppColors.navy,
        secondary: AppColors.navy,
        onSecondary: Colors.white,
        error: AppColors.error,
        surface: AppColors.surface,
        onSurface: AppColors.textPrimary,
      ),
      scaffoldBackgroundColor: AppColors.background,
      appBarTheme: const AppBarTheme(
        backgroundColor: AppColors.surface,
        foregroundColor: AppColors.textPrimary,
        elevation: 0,
        scrolledUnderElevation: 1,
        centerTitle: false,
        titleTextStyle: TextStyle(
          color: AppColors.textPrimary,
          fontSize: 18,
          fontWeight: FontWeight.w700,
          letterSpacing: -0.3,
        ),
        iconTheme: IconThemeData(color: AppColors.textPrimary),
      ),
      cardTheme: CardThemeData(
        color: AppColors.surface,
        elevation: 0,
        shape: RoundedRectangleBorder(
          borderRadius: BorderRadius.circular(12),
          side: const BorderSide(color: AppColors.border),
        ),
        margin: EdgeInsets.zero,
      ),
      inputDecorationTheme: InputDecorationTheme(
        filled: true,
        fillColor: AppColors.surface,
        contentPadding: const EdgeInsets.symmetric(horizontal: 16, vertical: 14),
        border: OutlineInputBorder(
          borderRadius: BorderRadius.circular(10),
          borderSide: const BorderSide(color: AppColors.border),
        ),
        enabledBorder: OutlineInputBorder(
          borderRadius: BorderRadius.circular(10),
          borderSide: const BorderSide(color: AppColors.border),
        ),
        focusedBorder: OutlineInputBorder(
          borderRadius: BorderRadius.circular(10),
          borderSide: const BorderSide(color: AppColors.amber, width: 2),
        ),
        errorBorder: OutlineInputBorder(
          borderRadius: BorderRadius.circular(10),
          borderSide: const BorderSide(color: AppColors.error),
        ),
        focusedErrorBorder: OutlineInputBorder(
          borderRadius: BorderRadius.circular(10),
          borderSide: const BorderSide(color: AppColors.error, width: 2),
        ),
        hintStyle: const TextStyle(color: AppColors.textMuted, fontSize: 14),
        labelStyle: const TextStyle(color: AppColors.textSecondary, fontSize: 14),
      ),
      elevatedButtonTheme: ElevatedButtonThemeData(
        style: ElevatedButton.styleFrom(
          backgroundColor: AppColors.amber,
          foregroundColor: AppColors.navy,
          elevation: 0,
          shadowColor: Colors.transparent,
          padding: const EdgeInsets.symmetric(horizontal: 24, vertical: 14),
          shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(10)),
          textStyle: const TextStyle(fontSize: 15, fontWeight: FontWeight.w700),
        ),
      ),
      textButtonTheme: TextButtonThemeData(
        style: TextButton.styleFrom(
          foregroundColor: AppColors.navy,
          padding: const EdgeInsets.symmetric(horizontal: 12, vertical: 8),
          shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(8)),
          textStyle: const TextStyle(fontSize: 14, fontWeight: FontWeight.w600),
        ),
      ),
      outlinedButtonTheme: OutlinedButtonThemeData(
        style: OutlinedButton.styleFrom(
          foregroundColor: AppColors.navy,
          side: const BorderSide(color: AppColors.border),
          padding: const EdgeInsets.symmetric(horizontal: 24, vertical: 14),
          shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(10)),
          textStyle: const TextStyle(fontSize: 15, fontWeight: FontWeight.w600),
        ),
      ),
      bottomNavigationBarTheme: const BottomNavigationBarThemeData(
        backgroundColor: AppColors.surface,
        selectedItemColor: AppColors.amber,
        unselectedItemColor: AppColors.textMuted,
        selectedLabelStyle: TextStyle(fontSize: 11, fontWeight: FontWeight.w600),
        unselectedLabelStyle: TextStyle(fontSize: 11),
        type: BottomNavigationBarType.fixed,
        elevation: 8,
      ),
      dividerTheme: const DividerThemeData(
        color: AppColors.border,
        thickness: 1,
        space: 1,
      ),
      snackBarTheme: SnackBarThemeData(
        backgroundColor: AppColors.navy,
        contentTextStyle: const TextStyle(color: Colors.white),
        shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(10)),
        behavior: SnackBarBehavior.floating,
      ),
    );
  }
}

// ============================================================
// TYPOGRAPHY HELPERS
// ============================================================

class AppText {
  AppText._();

  static const TextStyle h1 = TextStyle(
    fontSize: 24, fontWeight: FontWeight.w800,
    color: AppColors.textPrimary, letterSpacing: -0.5,
  );
  static const TextStyle h2 = TextStyle(
    fontSize: 20, fontWeight: FontWeight.w700,
    color: AppColors.textPrimary, letterSpacing: -0.3,
  );
  static const TextStyle h3 = TextStyle(
    fontSize: 17, fontWeight: FontWeight.w700,
    color: AppColors.textPrimary, letterSpacing: -0.2,
  );
  static const TextStyle body = TextStyle(
    fontSize: 14, fontWeight: FontWeight.w400,
    color: AppColors.textPrimary,
  );
  static const TextStyle bodyMedium = TextStyle(
    fontSize: 14, fontWeight: FontWeight.w500,
    color: AppColors.textPrimary,
  );
  static const TextStyle bodySemibold = TextStyle(
    fontSize: 14, fontWeight: FontWeight.w600,
    color: AppColors.textPrimary,
  );
  static const TextStyle caption = TextStyle(
    fontSize: 12, fontWeight: FontWeight.w400,
    color: AppColors.textSecondary,
  );
  static const TextStyle label = TextStyle(
    fontSize: 12, fontWeight: FontWeight.w600,
    color: AppColors.textSecondary, letterSpacing: 0.5,
  );
}
