import 'package:flutter/material.dart';
import 'package:provider/provider.dart';

import '../core/theme/app_theme.dart';
import '../providers/enquiry_provider.dart';
import '../providers/product_provider.dart';
import '../providers/project_provider.dart';

class DashboardScreen extends StatefulWidget {
  const DashboardScreen({super.key});

  @override
  State<DashboardScreen> createState() => _DashboardScreenState();
}

class _DashboardScreenState extends State<DashboardScreen> {
  @override
  void initState() {
    super.initState();
    WidgetsBinding.instance.addPostFrameCallback((_) => _loadAll());
  }

  Future<void> _loadAll() async {
    await Future.wait([
      context.read<EnquiryProvider>().load(),
      context.read<ProductProvider>().load(),
      context.read<ProjectProvider>().load(),
    ]);
  }

  @override
  Widget build(BuildContext context) {
    final enquiries = context.watch<EnquiryProvider>();
    final products = context.watch<ProductProvider>();
    final projects = context.watch<ProjectProvider>();

    return Scaffold(
      appBar: AppBar(title: const Text('KVM Admin — Dashboard')),
      body: RefreshIndicator(
        onRefresh: _loadAll,
        child: ListView(
          padding: const EdgeInsets.all(16),
          children: [
            GridView.count(
              crossAxisCount: 2,
              shrinkWrap: true,
              physics: const NeverScrollableScrollPhysics(),
              mainAxisSpacing: 14,
              crossAxisSpacing: 14,
              childAspectRatio: 1.3,
              children: [
                _StatCard(
                  label: 'New Enquiries',
                  value: enquiries.newCount.toString(),
                  icon: Icons.mark_email_unread_outlined,
                  color: AppColors.gold,
                ),
                _StatCard(
                  label: 'Total Enquiries',
                  value: enquiries.enquiries.length.toString(),
                  icon: Icons.message_outlined,
                  color: Colors.blue,
                ),
                _StatCard(
                  label: 'Products',
                  value: products.products.length.toString(),
                  icon: Icons.inventory_2_outlined,
                  color: AppColors.success,
                ),
                _StatCard(
                  label: 'Projects',
                  value: projects.projects.length.toString(),
                  icon: Icons.work_outline,
                  color: Colors.purple,
                ),
              ],
            ),
          ],
        ),
      ),
    );
  }
}

class _StatCard extends StatelessWidget {
  final String label;
  final String value;
  final IconData icon;
  final Color color;

  const _StatCard({
    required this.label,
    required this.value,
    required this.icon,
    required this.color,
  });

  @override
  Widget build(BuildContext context) {
    return Card(
      child: Padding(
        padding: const EdgeInsets.all(16),
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            Icon(icon, color: color, size: 26),
            const Spacer(),
            Text(
              value,
              style: const TextStyle(fontSize: 26, fontWeight: FontWeight.bold),
            ),
            Text(label, style: const TextStyle(color: AppColors.textMuted)),
          ],
        ),
      ),
    );
  }
}
