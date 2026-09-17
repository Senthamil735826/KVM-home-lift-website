// ============================================================
// ADMIN MODEL
// Matches /api/auth/login response: admin: { id, name, email }
// Also matches /api/admin/settings profile: { id, name, email, phone }
// ============================================================

class AdminModel {
  final int id;
  final String name;
  final String email;
  final String phone;

  const AdminModel({
    required this.id,
    required this.name,
    required this.email,
    this.phone = '',
  });

  factory AdminModel.fromJson(Map<String, dynamic> json) {
    return AdminModel(
      id:    (json['id'] as num).toInt(),
      name:  json['name']  as String? ?? '',
      email: json['email'] as String? ?? '',
      phone: json['phone'] as String? ?? '',
    );
  }

  Map<String, dynamic> toJson() => {
    'id':    id,
    'name':  name,
    'email': email,
    'phone': phone,
  };

  AdminModel copyWith({String? name, String? email, String? phone}) {
    return AdminModel(
      id:    id,
      name:  name  ?? this.name,
      email: email ?? this.email,
      phone: phone ?? this.phone,
    );
  }
}
