/// Matches the `Project` type in the website's Projects.tsx
enum ProjectStatus { completed, ongoing, inactive }

extension ProjectStatusX on ProjectStatus {
  static ProjectStatus fromString(String value) {
    switch (value) {
      case "Ongoing":
        return ProjectStatus.ongoing;
      case "Inactive":
        return ProjectStatus.inactive;
      case "Completed":
      default:
        return ProjectStatus.completed;
    }
  }

  String get label {
    switch (this) {
      case ProjectStatus.completed:
        return "Completed";
      case ProjectStatus.ongoing:
        return "Ongoing";
      case ProjectStatus.inactive:
        return "Inactive";
    }
  }
}

class Project {
  final int id;
  final String title;
  final String location;
  final String type;
  final String description;
  final ProjectStatus status;
  final String image;

  Project({
    required this.id,
    required this.title,
    required this.location,
    required this.type,
    required this.description,
    required this.status,
    required this.image,
  });

  factory Project.fromJson(Map<String, dynamic> json) {
    return Project(
      id: json['id'] as int,
      title: json['title']?.toString() ?? '',
      location: json['location']?.toString() ?? '',
      type: json['type']?.toString() ?? '',
      description: json['description']?.toString() ?? '',
      status: ProjectStatusX.fromString(json['status']?.toString() ?? 'Completed'),
      image: json['image']?.toString() ?? '',
    );
  }
}
