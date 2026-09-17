// ============================================================
// SETTINGS MODEL
// Matches GET /api/admin/settings response:
// {
//   success: true,
//   profile: { id, name, email, phone },
//   company: {
//     id, name, phone, email, address,
//     emailNewEnquiry, smsNewEnquiry,
//     emailSiteVisit, smsSiteVisit,
//     createdAt, updatedAt
//   }
// }
// ============================================================

class CompanySettingsModel {
  final int id;
  final String name;
  final String phone;
  final String email;
  final String address;
  final bool emailNewEnquiry;
  final bool smsNewEnquiry;
  final bool emailSiteVisit;
  final bool smsSiteVisit;

  const CompanySettingsModel({
    required this.id,
    required this.name,
    required this.phone,
    required this.email,
    required this.address,
    required this.emailNewEnquiry,
    required this.smsNewEnquiry,
    required this.emailSiteVisit,
    required this.smsSiteVisit,
  });

  factory CompanySettingsModel.fromJson(Map<String, dynamic> json) {
    return CompanySettingsModel(
      id:               (json['id'] as num).toInt(),
      name:             json['name']    as String? ?? '',
      phone:            json['phone']   as String? ?? '',
      email:            json['email']   as String? ?? '',
      address:          json['address'] as String? ?? '',
      emailNewEnquiry:  json['emailNewEnquiry'] as bool? ?? true,
      smsNewEnquiry:    json['smsNewEnquiry']   as bool? ?? true,
      emailSiteVisit:   json['emailSiteVisit']  as bool? ?? true,
      smsSiteVisit:     json['smsSiteVisit']    as bool? ?? true,
    );
  }

  Map<String, dynamic> toJson() => {
    'name':            name,
    'phone':           phone,
    'email':           email,
    'address':         address,
    'emailNewEnquiry': emailNewEnquiry,
    'smsNewEnquiry':   smsNewEnquiry,
    'emailSiteVisit':  emailSiteVisit,
    'smsSiteVisit':    smsSiteVisit,
  };

  CompanySettingsModel copyWith({
    String? name, String? phone, String? email, String? address,
    bool? emailNewEnquiry, bool? smsNewEnquiry,
    bool? emailSiteVisit, bool? smsSiteVisit,
  }) {
    return CompanySettingsModel(
      id: id,
      name:            name            ?? this.name,
      phone:           phone           ?? this.phone,
      email:           email           ?? this.email,
      address:         address         ?? this.address,
      emailNewEnquiry: emailNewEnquiry ?? this.emailNewEnquiry,
      smsNewEnquiry:   smsNewEnquiry   ?? this.smsNewEnquiry,
      emailSiteVisit:  emailSiteVisit  ?? this.emailSiteVisit,
      smsSiteVisit:    smsSiteVisit    ?? this.smsSiteVisit,
    );
  }
}

class SettingsModel {
  final AdminProfileModel profile;
  final CompanySettingsModel company;

  const SettingsModel({required this.profile, required this.company});

  factory SettingsModel.fromJson(Map<String, dynamic> json) {
    return SettingsModel(
      profile: AdminProfileModel.fromJson(json['profile'] as Map<String, dynamic>),
      company: CompanySettingsModel.fromJson(json['company'] as Map<String, dynamic>),
    );
  }
}

class AdminProfileModel {
  final int id;
  final String name;
  final String email;
  final String phone;

  const AdminProfileModel({
    required this.id,
    required this.name,
    required this.email,
    required this.phone,
  });

  factory AdminProfileModel.fromJson(Map<String, dynamic> json) {
    return AdminProfileModel(
      id:    (json['id'] as num).toInt(),
      name:  json['name']  as String? ?? '',
      email: json['email'] as String? ?? '',
      phone: json['phone'] as String? ?? '',
    );
  }

  Map<String, dynamic> toJson() => {
    'name':  name,
    'email': email,
    'phone': phone,
  };

  AdminProfileModel copyWith({String? name, String? email, String? phone}) {
    return AdminProfileModel(
      id: id,
      name:  name  ?? this.name,
      email: email ?? this.email,
      phone: phone ?? this.phone,
    );
  }
}
