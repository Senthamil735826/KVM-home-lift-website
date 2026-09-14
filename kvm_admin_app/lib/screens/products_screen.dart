import 'package:flutter/material.dart';
import 'package:provider/provider.dart';

import '../core/theme/app_theme.dart';
import '../providers/product_provider.dart';
import '../widgets/state_views.dart';
import '../widgets/status_badge.dart';

class ProductsScreen extends StatefulWidget {
  const ProductsScreen({super.key});

  @override
  State<ProductsScreen> createState() => _ProductsScreenState();
}

class _ProductsScreenState extends State<ProductsScreen> {
  @override
  void initState() {
    super.initState();
    WidgetsBinding.instance.addPostFrameCallback(
      (_) => context.read<ProductProvider>().load(),
    );
  }

  @override
  Widget build(BuildContext context) {
    final provider = context.watch<ProductProvider>();

    return Scaffold(
      appBar: AppBar(
        title: const Text('Products'),
        // Full create/edit/delete needs the admin/products page code —
        // see README "Known gaps" section.
      ),
      body: Builder(builder: (context) {
        if (provider.loading && provider.products.isEmpty) {
          return const LoadingView();
        }
        if (provider.error != null) {
          return ErrorView(message: provider.error!, onRetry: provider.load);
        }
        if (provider.products.isEmpty) {
          return const EmptyView(
              message: 'No products found.', icon: Icons.inventory_2_outlined);
        }
        return RefreshIndicator(
          onRefresh: provider.load,
          child: ListView.separated(
            padding: const EdgeInsets.all(12),
            itemCount: provider.products.length,
            separatorBuilder: (_, __) => const SizedBox(height: 10),
            itemBuilder: (_, i) {
              final p = provider.products[i];
              return Card(
                child: ListTile(
                  contentPadding: const EdgeInsets.all(12),
                  leading: ClipRRect(
                    borderRadius: BorderRadius.circular(10),
                    child: p.image.isNotEmpty
                        ? Image.network(
                            p.image,
                            width: 52,
                            height: 52,
                            fit: BoxFit.cover,
                            errorBuilder: (_, __, ___) => Container(
                              width: 52,
                              height: 52,
                              color: AppColors.background,
                              child: const Icon(Icons.image_not_supported_outlined),
                            ),
                          )
                        : Container(
                            width: 52,
                            height: 52,
                            color: AppColors.background,
                            child: const Icon(Icons.inventory_2_outlined),
                          ),
                  ),
                  title: Text(p.name, style: const TextStyle(fontWeight: FontWeight.bold)),
                  subtitle: Text(
                    p.description,
                    maxLines: 2,
                    overflow: TextOverflow.ellipsis,
                  ),
                  trailing: StatusBadge.simple(p.status),
                ),
              );
            },
          ),
        );
      }),
    );
  }
}
