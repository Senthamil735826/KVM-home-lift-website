import 'package:flutter/material.dart';

import '../core/theme/app_theme.dart';
import 'dashboard_screen.dart';
import 'enquiries_screen.dart';
import 'products_screen.dart';
import 'projects_screen.dart';
import 'settings_screen.dart';

/// Bottom navigation mirrors the website sidebar's 5 sections:
/// Dashboard, Enquiries, Products, Projects, Settings (layout.tsx).
class HomeShell extends StatefulWidget {
  const HomeShell({super.key});

  @override
  State<HomeShell> createState() => _HomeShellState();
}

class _HomeShellState extends State<HomeShell> {
  int _index = 0;

  final _screens = const [
    DashboardScreen(),
    EnquiriesScreen(),
    ProductsScreen(),
    ProjectsScreen(),
    SettingsScreen(),
  ];

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      body: IndexedStack(index: _index, children: _screens),
      bottomNavigationBar: NavigationBar(
        selectedIndex: _index,
        onDestinationSelected: (i) => setState(() => _index = i),
        backgroundColor: AppColors.navy,
        indicatorColor: AppColors.gold,
        labelBehavior: NavigationDestinationLabelBehavior.alwaysShow,
        destinations: const [
          NavigationDestination(
            icon: Icon(Icons.dashboard_outlined, color: Colors.white70),
            selectedIcon: Icon(Icons.dashboard, color: AppColors.navy),
            label: 'Dashboard',
          ),
          NavigationDestination(
            icon: Icon(Icons.message_outlined, color: Colors.white70),
            selectedIcon: Icon(Icons.message, color: AppColors.navy),
            label: 'Enquiries',
          ),
          NavigationDestination(
            icon: Icon(Icons.inventory_2_outlined, color: Colors.white70),
            selectedIcon: Icon(Icons.inventory_2, color: AppColors.navy),
            label: 'Products',
          ),
          NavigationDestination(
            icon: Icon(Icons.work_outline, color: Colors.white70),
            selectedIcon: Icon(Icons.work, color: AppColors.navy),
            label: 'Projects',
          ),
          NavigationDestination(
            icon: Icon(Icons.settings_outlined, color: Colors.white70),
            selectedIcon: Icon(Icons.settings, color: AppColors.navy),
            label: 'Settings',
          ),
        ],
      ),
    );
  }
}
