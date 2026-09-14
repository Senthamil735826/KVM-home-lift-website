import 'package:flutter/material.dart';
import 'package:provider/provider.dart';

import '../core/theme/app_theme.dart';
import '../models/enquiry.dart';
import '../providers/enquiry_provider.dart';
import '../widgets/state_views.dart';
import '../widgets/status_badge.dart';

class EnquiriesScreen extends StatefulWidget {
  const EnquiriesScreen({super.key});

  @override
  State<EnquiriesScreen> createState() => _EnquiriesScreenState();
}

class _EnquiriesScreenState extends State<EnquiriesScreen> {
  String _search = '';
  String _statusFilter = 'All';

  @override
  void initState() {
    super.initState();
    WidgetsBinding.instance.addPostFrameCallback(
      (_) => context.read<EnquiryProvider>().load(),
    );
  }

  List<Enquiry> _filtered(List<Enquiry> all) {
    return all.where((e) {
      final matchesStatus =
          _statusFilter == 'All' || e.status.label == _statusFilter;
      final query = _search.toLowerCase();
      final matchesSearch = query.isEmpty ||
          e.name.toLowerCase().contains(query) ||
          e.phone.toLowerCase().contains(query) ||
          e.email.toLowerCase().contains(query);
      return matchesStatus && matchesSearch;
    }).toList();
  }

  @override
  Widget build(BuildContext context) {
    final provider = context.watch<EnquiryProvider>();
    final list = _filtered(provider.enquiries);

    return Scaffold(
      appBar: AppBar(title: const Text('Enquiries')),
      body: Column(
        children: [
          Padding(
            padding: const EdgeInsets.all(12),
            child: Column(
              children: [
                TextField(
                  decoration: const InputDecoration(
                    hintText: 'Search by name, phone or email',
                    prefixIcon: Icon(Icons.search),
                  ),
                  onChanged: (v) => setState(() => _search = v),
                ),
                const SizedBox(height: 10),
                SizedBox(
                  height: 36,
                  child: ListView(
                    scrollDirection: Axis.horizontal,
                    children: [
                      'All',
                      'New',
                      'Contacted',
                      'Site Visit',
                      'Completed'
                    ]
                        .map((s) => Padding(
                              padding: const EdgeInsets.only(right: 8),
                              child: ChoiceChip(
                                label: Text(s),
                                selected: _statusFilter == s,
                                onSelected: (_) =>
                                    setState(() => _statusFilter = s),
                                selectedColor: AppColors.gold,
                              ),
                            ))
                        .toList(),
                  ),
                ),
              ],
            ),
          ),
          Expanded(
            child: Builder(builder: (context) {
              if (provider.loading && provider.enquiries.isEmpty) {
                return const LoadingView();
              }
              if (provider.error != null) {
                return ErrorView(
                  message: provider.error!,
                  onRetry: provider.load,
                );
              }
              if (list.isEmpty) {
                return const EmptyView(
                  message: 'No enquiries match your filters.',
                  icon: Icons.message_outlined,
                );
              }
              return RefreshIndicator(
                onRefresh: provider.load,
                child: ListView.separated(
                  padding: const EdgeInsets.all(12),
                  itemCount: list.length,
                  separatorBuilder: (_, __) => const SizedBox(height: 10),
                  itemBuilder: (_, i) => _EnquiryCard(enquiry: list[i]),
                ),
              );
            }),
          ),
        ],
      ),
    );
  }
}

class _EnquiryCard extends StatelessWidget {
  final Enquiry enquiry;
  const _EnquiryCard({required this.enquiry});

  @override
  Widget build(BuildContext context) {
    return Card(
      child: InkWell(
        borderRadius: BorderRadius.circular(16),
        onTap: () => _showDetail(context, enquiry),
        child: Padding(
          padding: const EdgeInsets.all(14),
          child: Column(
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              Row(
                children: [
                  Expanded(
                    child: Text(
                      enquiry.name,
                      style: const TextStyle(
                          fontWeight: FontWeight.bold, fontSize: 16),
                    ),
                  ),
                  StatusBadge.enquiry(enquiry.status.label),
                ],
              ),
              const SizedBox(height: 6),
              Text('${enquiry.phone} • ${enquiry.requirement}',
                  style: const TextStyle(color: AppColors.textMuted)),
            ],
          ),
        ),
      ),
    );
  }

  void _showDetail(BuildContext context, Enquiry enquiry) {
    showModalBottomSheet(
      context: context,
      isScrollControlled: true,
      shape: const RoundedRectangleBorder(
        borderRadius: BorderRadius.vertical(top: Radius.circular(20)),
      ),
      builder: (_) => _EnquiryDetailSheet(enquiry: enquiry),
    );
  }
}

class _EnquiryDetailSheet extends StatelessWidget {
  final Enquiry enquiry;
  const _EnquiryDetailSheet({required this.enquiry});

  @override
  Widget build(BuildContext context) {
    final provider = context.read<EnquiryProvider>();

    return DraggableScrollableSheet(
      initialChildSize: 0.7,
      maxChildSize: 0.95,
      expand: false,
      builder: (_, controller) => ListView(
        controller: controller,
        padding: const EdgeInsets.all(20),
        children: [
          Text(enquiry.name,
              style:
                  const TextStyle(fontSize: 20, fontWeight: FontWeight.bold)),
          const SizedBox(height: 6),
          StatusBadge.enquiry(enquiry.status.label),
          const SizedBox(height: 16),
          _row(Icons.phone, enquiry.phone),
          _row(Icons.email_outlined, enquiry.email),
          _row(Icons.location_on_outlined, enquiry.address),
          _row(Icons.build_outlined, enquiry.requirement),
          const SizedBox(height: 8),
          const Text('Message', style: TextStyle(fontWeight: FontWeight.bold)),
          const SizedBox(height: 4),
          Text(enquiry.message.isEmpty ? '—' : enquiry.message),
          const SizedBox(height: 20),
          const Text('Update status',
              style: TextStyle(fontWeight: FontWeight.bold)),
          const SizedBox(height: 8),
          Wrap(
            spacing: 8,
            children: EnquiryStatus.values.map((s) {
              return ChoiceChip(
                label: Text(s.label),
                selected: enquiry.status == s,
                selectedColor: AppColors.gold,
                onSelected: (_) async {
                  await provider.updateStatus(enquiry.id, s);
                  if (context.mounted) Navigator.pop(context);
                },
              );
            }).toList(),
          ),
          const SizedBox(height: 24),
          SizedBox(
            width: double.infinity,
            child: OutlinedButton.icon(
              icon: const Icon(Icons.delete_outline, color: AppColors.danger),
              label: const Text('Delete enquiry',
                  style: TextStyle(color: AppColors.danger)),
              onPressed: () async {
                final confirmed = await showDialog<bool>(
                  context: context,
                  builder: (_) => AlertDialog(
                    title: const Text('Delete enquiry?'),
                    content: const Text('This cannot be undone.'),
                    actions: [
                      TextButton(
                        onPressed: () => Navigator.pop(context, false),
                        child: const Text('Cancel'),
                      ),
                      TextButton(
                        onPressed: () => Navigator.pop(context, true),
                        child: const Text('Delete',
                            style: TextStyle(color: AppColors.danger)),
                      ),
                    ],
                  ),
                );
                if (confirmed == true) {
                  await provider.delete(enquiry.id);
                  if (context.mounted) Navigator.pop(context);
                }
              },
            ),
          ),
        ],
      ),
    );
  }

  Widget _row(IconData icon, String text) {
    return Padding(
      padding: const EdgeInsets.symmetric(vertical: 4),
      child: Row(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          Icon(icon, size: 18, color: AppColors.textMuted),
          const SizedBox(width: 10),
          Expanded(child: Text(text.isEmpty ? '—' : text)),
        ],
      ),
    );
  }
}
