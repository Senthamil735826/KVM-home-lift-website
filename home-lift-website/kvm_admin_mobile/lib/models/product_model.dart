// ============================================================
// PRODUCT MODEL
// Matches GET /api/products array items and
// POST/PATCH /api/products response.product
//
// Fields (from Prisma schema + API inspection):
//   id, name, description, status, image, createdAt, updatedAt
//
// status values: "Active" | "Inactive"
// image: URL string (not a file — backend accepts URL only)
// ============================================================

class ProductModel {
  final int id;
  final String name;
  final String description;
  final String status;
  final String image;
  final DateTime? createdAt;
  final DateTime? updatedAt;

  const ProductModel({
    required this.id,
    required this.name,
    required this.description,
    required this.status,
    required this.image,
    this.createdAt,
    this.updatedAt,
  });

  bool get isActive => status == 'Active';

  factory ProductModel.fromJson(Map<String, dynamic> json) {
    return ProductModel(
      id:          (json['id'] as num).toInt(),
      name:        json['name']        as String? ?? '',
      description: json['description'] as String? ?? '',
      status:      json['status']      as String? ?? 'Active',
      image:       json['image']       as String? ?? '',
      createdAt:   json['createdAt'] != null
          ? DateTime.tryParse(json['createdAt'] as String)
          : null,
      updatedAt:   json['updatedAt'] != null
          ? DateTime.tryParse(json['updatedAt'] as String)
          : null,
    );
  }

  Map<String, dynamic> toJson() => {
    'id':          id,
    'name':        name,
    'description': description,
    'status':      status,
    'image':       image,
  };
}
