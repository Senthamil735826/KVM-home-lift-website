/// Matches the `Product` type in the website's Products.tsx
class Product {
  final int id;
  final String name;
  final String description;
  final String status; // "Active" | "Inactive"
  final String image;

  Product({
    required this.id,
    required this.name,
    required this.description,
    required this.status,
    required this.image,
  });

  bool get isActive => status == "Active";

  factory Product.fromJson(Map<String, dynamic> json) {
    return Product(
      id: json['id'] as int,
      name: json['name']?.toString() ?? '',
      description: json['description']?.toString() ?? '',
      status: json['status']?.toString() ?? 'Inactive',
      image: json['image']?.toString() ?? '',
    );
  }
}
