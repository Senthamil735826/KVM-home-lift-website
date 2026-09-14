import 'package:flutter/foundation.dart';

import '../models/enquiry.dart';
import '../services/enquiry_service.dart';

class EnquiryProvider extends ChangeNotifier {
  final _service = EnquiryService();

  List<Enquiry> _enquiries = [];
  bool _loading = false;
  String? _error;

  List<Enquiry> get enquiries => _enquiries;
  bool get loading => _loading;
  String? get error => _error;

  int get newCount =>
      _enquiries.where((e) => e.status == EnquiryStatus.newEnquiry).length;

  Future<void> load() async {
    _loading = true;
    _error = null;
    notifyListeners();

    try {
      _enquiries = await _service.fetchAll();
    } catch (e) {
      _error = e.toString();
    } finally {
      _loading = false;
      notifyListeners();
    }
  }

  Future<void> updateStatus(int id, EnquiryStatus status) async {
    await _service.updateStatus(id, status);
    _enquiries = _enquiries
        .map((e) => e.id == id ? e.copyWith(status: status) : e)
        .toList();
    notifyListeners();
  }

  Future<void> delete(int id) async {
    await _service.delete(id);
    _enquiries = _enquiries.where((e) => e.id != id).toList();
    notifyListeners();
  }
}
