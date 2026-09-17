// ============================================================
// ENQUIRY MODEL
// Matches GET /api/enquiries array items.
//
// Fields (from Prisma schema + API inspection):
//   id, name, phone, email, address, requirement, message,
//   status, createdAt, updatedAt
//
// status values: "New" | "Contacted" | "Site Visit" | "Completed"
// ============================================================

const kEnquiryStatuses = ['New', 'Contacted', 'Site Visit', 'Completed'];

class EnquiryModel {
  final int id;
  final String name;
  final String phone;
  final String email;
  final String address;
  final String requirement;
  final String message;
  final String status;
  final DateTime? createdAt;
  final DateTime? updatedAt;

  const EnquiryModel({
    required this.id,
    required this.name,
    required this.phone,
    required this.email,
    required this.address,
    required this.requirement,
    required this.message,
    required this.status,
    this.createdAt,
    this.updatedAt,
  });

  bool get isNew => status == 'New';

  factory EnquiryModel.fromJson(Map<String, dynamic> json) {
    return EnquiryModel(
      id:          (json['id'] as num).toInt(),
      name:        json['name']        as String? ?? '',
      phone:       json['phone']       as String? ?? '',
      email:       json['email']       as String? ?? '',
      address:     json['address']     as String? ?? '',
      requirement: json['requirement'] as String? ?? '',
      message:     json['message']     as String? ?? '',
      status:      json['status']      as String? ?? 'New',
      createdAt:   json['createdAt'] != null
          ? DateTime.tryParse(json['createdAt'].toString())
          : null,
      updatedAt:   json['updatedAt'] != null
          ? DateTime.tryParse(json['updatedAt'].toString())
          : null,
    );
  }

  EnquiryModel copyWith({String? status}) {
    return EnquiryModel(
      id: id, name: name, phone: phone, email: email,
      address: address, requirement: requirement, message: message,
      status: status ?? this.status,
      createdAt: createdAt, updatedAt: updatedAt,
    );
  }
}
