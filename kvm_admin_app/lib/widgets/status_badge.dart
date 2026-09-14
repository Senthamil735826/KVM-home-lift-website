import 'package:flutter/material.dart';

import '../core/theme/app_theme.dart';

class StatusBadge extends StatelessWidget {
  final String label;
  final Color color;

  const StatusBadge({super.key, required this.label, required this.color});

  factory StatusBadge.enquiry(String status) {
    switch (status) {
      case 'New':
        return StatusBadge(label: status, color: AppColors.gold);
      case 'Contacted':
        return const StatusBadge(label: 'Contacted', color: Colors.blue);
      case 'Site Visit':
        return const StatusBadge(label: 'Site Visit', color: Colors.purple);
      case 'Completed':
        return StatusBadge(label: status, color: AppColors.success);
      default:
        return StatusBadge(label: status, color: AppColors.textMuted);
    }
  }

  factory StatusBadge.simple(String status) {
    final positive = status == 'Active' || status == 'Completed' || status == 'Ongoing';
    return StatusBadge(
      label: status,
      color: positive ? AppColors.success : AppColors.textMuted,
    );
  }

  @override
  Widget build(BuildContext context) {
    return Container(
      padding: const EdgeInsets.symmetric(horizontal: 10, vertical: 5),
      decoration: BoxDecoration(
        color: color.withOpacity(0.12),
        borderRadius: BorderRadius.circular(20),
      ),
      child: Text(
        label,
        style: TextStyle(
          color: color,
          fontWeight: FontWeight.w700,
          fontSize: 12,
        ),
      ),
    );
  }
}
