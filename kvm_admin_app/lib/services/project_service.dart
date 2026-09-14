import '../core/constants/api_constants.dart';
import '../models/project.dart';
import 'api_client.dart';

/// Same note as ProductService: only GET /api/projects was present
/// in the files you gave me (from the public-facing Projects.tsx).
/// Read-only for now — send me the admin/projects page code to add
/// create/edit/delete.
class ProjectService {
  final _dio = ApiClient.instance.dio;

  Future<List<Project>> fetchAll() async {
    final response = await _dio.get(ApiConstants.projects);

    if (response.statusCode != 200) {
      throw Exception('Projects API error: ${response.statusCode}');
    }

    final data = response.data;
    if (data is! List) {
      throw Exception('Invalid projects data received.');
    }

    return data.map((e) => Project.fromJson(e as Map<String, dynamic>)).toList();
  }
}
