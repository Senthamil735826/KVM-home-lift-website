import 'package:flutter/material.dart';
import 'package:provider/provider.dart';

import '../core/theme/app_theme.dart';
import '../providers/project_provider.dart';
import '../widgets/state_views.dart';
import '../widgets/status_badge.dart';

class ProjectsScreen extends StatefulWidget {
  const ProjectsScreen({super.key});

  @override
  State<ProjectsScreen> createState() => _ProjectsScreenState();
}

class _ProjectsScreenState extends State<ProjectsScreen> {
  @override
  void initState() {
    super.initState();
    WidgetsBinding.instance.addPostFrameCallback(
      (_) => context.read<ProjectProvider>().load(),
    );
  }

  @override
  Widget build(BuildContext context) {
    final provider = context.watch<ProjectProvider>();

    return Scaffold(
      appBar: AppBar(title: const Text('Projects')),
      body: Builder(builder: (context) {
        if (provider.loading && provider.projects.isEmpty) {
          return const LoadingView();
        }
        if (provider.error != null) {
          return ErrorView(message: provider.error!, onRetry: provider.load);
        }
        if (provider.projects.isEmpty) {
          return const EmptyView(
              message: 'No projects found.', icon: Icons.work_outline);
        }
        return RefreshIndicator(
          onRefresh: provider.load,
          child: ListView.separated(
            padding: const EdgeInsets.all(12),
            itemCount: provider.projects.length,
            separatorBuilder: (_, __) => const SizedBox(height: 10),
            itemBuilder: (_, i) {
              final p = provider.projects[i];
              return Card(
                child: Padding(
                  padding: const EdgeInsets.all(14),
                  child: Column(
                    crossAxisAlignment: CrossAxisAlignment.start,
                    children: [
                      Row(
                        children: [
                          Expanded(
                            child: Text(p.title,
                                style: const TextStyle(
                                    fontWeight: FontWeight.bold, fontSize: 16)),
                          ),
                          StatusBadge.simple(p.status.label),
                        ],
                      ),
                      const SizedBox(height: 6),
                      Text('${p.type} • ${p.location}',
                          style: const TextStyle(color: AppColors.textMuted)),
                      if (p.description.isNotEmpty) ...[
                        const SizedBox(height: 6),
                        Text(p.description,
                            maxLines: 2, overflow: TextOverflow.ellipsis),
                      ],
                    ],
                  ),
                ),
              );
            },
          ),
        );
      }),
    );
  }
}
