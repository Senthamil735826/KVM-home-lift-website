import '../core/constants/api_constants.dart';
import '../models/product.dart';
import 'api_client.dart';

/// NOTE: only GET /api/products was present in the files you gave me
/// (from the public-facing Products.tsx). Your admin/products page
/// itself wasn't included, so this app shows products read-only for
/// now. If you send me that page's code later, I'll add create/edit/
/// delete here the same way it's done in EnquiryService.
class ProductService {
  final _dio = ApiClient.instance.dio;

  Future<List<Product>> fetchAll() async {
    final response = await _dio.get(ApiConstants.products);

    if (response.statusCode != 200) {
      throw Exception('Products API error: ${response.statusCode}');
    }

    final data = response.data;
    if (data is! List) {
      throw Exception('Invalid products data received.');
    }

    return data.map((e) => Product.fromJson(e as Map<String, dynamic>)).toList();
  }
}
