
# SmartAttend – Project Architecture

## 1. Overview

SmartAttend is a GPS-based employee attendance management system developed using FlutterFlow, Firebase, Google Apps Script and Google Sheets.

## 2. System Architecture

### Frontend
- FlutterFlow Web Application
- Employee login
- Check In and Check Out
- GPS location capture

### GPS Verification
- Captures employee device location.
- Calculates distance from the academy.
- Allows attendance within a configured 900-metre radius.

### Backend
- Firebase Authentication manages employee login.
- Cloud Firestore stores attendance records.
- Firestore Security Rules restrict employee access.

### Automation
- Google Apps Script connects to the Firestore REST API.
- Imports new attendance records.
- Updates existing records using Firebase Record ID.
- Runs automatically every 5 minutes.

### Reporting
- Google Sheets stores attendance information.
- Calculates working hours.
- Tracks late arrivals.
- Tracks early departures.
- Calculates overtime.
- Provides daily and monthly reports.

## 3. Attendance Workflow

1. Employee logs in.
2. Application captures GPS location.
3. Geofence validation checks the employee's distance.
4. Employee checks in.
5. Check-in timestamp and GPS coordinates are saved in Firestore.
6. Employee checks out.
7. Check-out timestamp and GPS coordinates are saved.
8. Apps Script synchronizes records with Google Sheets.
9. Attendance calculations and dashboards are updated.

## 4. Technology Stack

| Component | Technology |
|---|---|
| Frontend | FlutterFlow |
| Authentication | Firebase Authentication |
| Database | Cloud Firestore |
| Location | GPS / Geolocation |
| Automation | Google Apps Script |
| Reporting | Google Sheets |
| Source Control | GitHub |

## 5. Important Configuration

- Academy geofence radius: 900 metres
- Database region: asia-south1
- Synchronization interval: 5 minutes
- Working schedule: Monday to Sunday

## 6. Project Status

- Web application published.
- GPS attendance tested.
- Firebase integration tested.
- Google Sheets synchronization tested.
- Employee rollout and additional validation pending.
