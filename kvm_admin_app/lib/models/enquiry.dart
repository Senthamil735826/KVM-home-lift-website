/// Matches the `Enquiry` type in the website's admin/enquiries/page.tsx
enum EnquiryStatus { newEnquiry, contacted, siteVisit, completed }

extension EnquiryStatusX on EnquiryStatus {
  static EnquiryStatus fromString(String value) {
    switch (value) {
      case "Contacted":
        return EnquiryStatus.contacted;
      case "Site Visit":
        return EnquiryStatus.siteVisit;
      case "Completed":
        return EnquiryStatus.completed;
      case "New":
      default:
        return EnquiryStatus.newEnquiry;
    }
  }

  String get label {
    switch (this) {
      case EnquiryStatus.newEnquiry:
        return "New";
      case EnquiryStatus.contacted:
        return "Contacted";
      case EnquiryStatus.siteVisit:
        return "Site Visit";
      case EnquiryStatus.completed:
        return "Completed";
    }
  }
}

class Enquiry {
  final int id;
  final String name;
  final String phone;
  final String email;
  final String address;
  final String requirement;
  final String message;
  final EnquiryStatus status;
  final String createdAt;
  final String updatedAt;

  Enquiry({
    required this.id,
    required this.name,
    required this.phone,
    required this.email,
    required this.address,
    required this.requirement,
    required this.message,
    required this.status,
    required this.createdAt,
    required this.updatedAt,
  });

  factory Enquiry.fromJson(Map<String, dynamic> json) {
    return Enquiry(
      id: json['id'] as int,
      name: json['name']?.toString() ?? '',
      phone: json['phone']?.toString() ?? '',
      email: json['email']?.toString() ?? '',
      address: json['address']?.toString() ?? '',
      requirement: json['requirement']?.toString() ?? '',
      message: json['message']?.toString() ?? '',
      status: EnquiryStatusX.fromString(json['status']?.toString() ?? 'New'),
      createdAt: json['createdAt']?.toString() ?? '',
      updatedAt: json['updatedAt']?.toString() ?? '',
    );
  }

  Enquiry copyWith({EnquiryStatus? status}) {
    return Enquiry(
      id: id,
      name: name,
      phone: phone,
      email: email,
      address: address,
      requirement: requirement,
      message: message,
      status: status ?? this.status,
      createdAt: createdAt,
      updatedAt: updatedAt,
    );
  }
}
