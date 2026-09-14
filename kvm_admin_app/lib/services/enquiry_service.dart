import '../core/constants/api_constants.dart';
import '../models/enquiry.dart';
import 'api_client.dart';

/// Mirrors exactly what admin/enquiries/page.tsx does:
/// GET /api/enquiries, PATCH /api/enquiries (id + status), DELETE /api/enquiries?id=
class EnquiryService {
  final _dio = ApiClient.instance.dio;

  Future<List<Enquiry>> fetchAll() async {
    final response = await _dio.get(ApiConstants.enquiries);

    if (response.statusCode != 200) {
      throw Exception('Failed to load enquiries');
    }

    final data = response.data;
    if (data is! List) {
      throw Exception('Invalid enquiry data');
    }

    final enquiries =
        data.map((e) => Enquiry.fromJson(e as Map<String, dynamic>)).toList();

    // Same sort as the website: newest first.
    enquiries.sort((a, b) => b.createdAt.compareTo(a.createdAt));
    return enquiries;
  }

  Future<void> updateStatus(int id, EnquiryStatus status) async {
    final response = await _dio.patch(
      ApiConstants.enquiries,
      data: {
        'id': id,
        'status': status.label,
      },
    );

    if (response.statusCode != 200) {
      throw Exception('Failed to update status');
    }
  }

  Future<void> delete(int id) async {
    final response = await _dio.delete(
      ApiConstants.enquiries,
      queryParameters: {'id': id},
    );

    if (response.statusCode != 200) {
      throw Exception('Failed to delete enquiry');
    }
  }
}
