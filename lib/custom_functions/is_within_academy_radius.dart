
import 'dart:math' as math;

/// Checks whether the employee is within 900 metres
/// of the Star Aviation Academy location.
bool isWithinAcademyRadius({
  required double currentLatitude,
  required double currentLongitude,
}) {
  const double academyLatitude = 17.4420752;
  const double academyLongitude = 78.4407079;
  const double earthRadius = 6371000;

  final lat1 = currentLatitude * math.pi / 180;
  final lon1 = currentLongitude * math.pi / 180;

  final lat2 = academyLatitude * math.pi / 180;
  final lon2 = academyLongitude * math.pi / 180;

  final dLat = lat2 - lat1;
  final dLon = lon2 - lon1;

  final a = math.pow(math.sin(dLat / 2), 2) +
      math.cos(lat1) *
          math.cos(lat2) *
          math.pow(math.sin(dLon / 2), 2);

  final distance = earthRadius *
      2 *
      math.atan2(math.sqrt(a), math.sqrt(1 - a));

  print('Distance from academy: ${distance.toStringAsFixed(2)} metres');

  return distance <= 900;
}
