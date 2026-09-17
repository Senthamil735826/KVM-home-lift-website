// ============================================================
// PROJECT MODEL
// Matches GET /api/projects array items and
// POST/PATCH /api/projects response.project
//
// Fields (from Prisma schema + API inspection):
//   id, title, location, type, description, status, image,
//   createdAt, updatedAt
//
// status values: "Completed" | "Ongoing" | "Inactive"
// image: URL string
// ============================================================

const kProjectStatuses = ['Completed', 'Ongoing', 'Inactive'];

class ProjectModel {
  final int id;
  final String title;
  final String location;
  final String type;
  final String description;
  final String status;
  final String image;
  final DateTime? createdAt;
  final DateTime? updatedAt;

  const ProjectModel({
    required this.id,
    required this.title,
    required this.location,
    required this.type,
    required this.description,
    required this.status,
    required this.image,
    this.createdAt,
    this.updatedAt,
  });

  factory ProjectModel.fromJson(Map<String, dynamic> json) {
    return ProjectModel(
      id:          (json['id'] as num).toInt(),
      title:       json['title']       as String? ?? '',
      location:    json['location']    as String? ?? '',
      type:        json['type']        as String? ?? '',
      description: json['description'] as String? ?? '',
      status:      json['status']      as String? ?? 'Completed',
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
    'title':       title,
    'location':    location,
    'type':        type,
    'description': description,
    'status':      status,
    'image':       image,
  };
}
