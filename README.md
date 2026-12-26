# SmartAttend-GPS-Attendance-System
GPS-Based Employee Attendance Management System using FlutterFlow, Firebase and Google Sheets
# SmartAttend – GPS-Based Employee Attendance Management System

A web-based employee attendance management system built using FlutterFlow, Firebase and Google Sheets, designed to record employee attendance with GPS location verification and automated reporting.

## Project Overview

SmartAttend helps organizations manage employee attendance digitally. Employees can check in and check out through a web application, while attendance timestamps and GPS coordinates are stored in Firebase and synchronized with Google Sheets.

## Key Features

- **Employee Authentication:** Secure email and password login.
- **GPS Attendance:** Capture employee location during Check In and Check Out.
- **Attendance Management:** Record employee ID, name, timestamps and GPS coordinates.
- **Duplicate Check-In Prevention:** Prevent multiple open attendance records.
- **Firebase Database:** Store attendance records in Cloud Firestore.
- **Automated Google Sheets Sync:** Synchronize attendance records every 5 minutes.
- **Attendance Calculations:** Track working hours, late arrivals, early departures and overtime.
- **Attendance Dashboard:** View daily and monthly attendance information.

## Technology Stack

| Technology | Purpose |
|---|---|
| FlutterFlow | Application development |
| Firebase Authentication | Employee login |
| Cloud Firestore | Attendance database |
| GPS / Geolocation | Location capture |
| Google Apps Script | Data synchronization |
| Google Sheets | Attendance reports and dashboard |

## Application Workflow

1. Employee logs in using their registered account.
2. Employee performs Check In.
3. Application captures the current GPS location and timestamp.
4. Attendance information is stored in Firebase.
5. Employee performs Check Out.
6. Check-out timestamp and GPS location are saved.
7. Google Apps Script synchronizes records with Google Sheets.
8. Attendance reports and calculations are updated.

## Attendance Schedule

| Day | Working Hours |
|---|---|
| Monday – Friday | 10:00 AM – 6:00 PM |
| Saturday | 10:00 AM – 5:00 PM |
| Sunday | 10:00 AM – 4:00 PM |

## Project Status

- Web application published.
- Check In and Check Out tested.
- GPS location capture tested.
- Firebase database integration tested.
- Automatic Google Sheets synchronization tested.
- Employee account rollout and additional validation pending.

## Screenshots

Screenshots of the login page, attendance dashboard, Check In / Check Out and Google Sheets reports will be added here.

## Live Application

The application is deployed using FlutterFlow.

## Developer

**Sai Sujita Mamillapalli**

Project: SmartAttend – GPS-Based Employee Attendance Management System

---

*This project was developed as a practical employee attendance automation solution using low-code application development and cloud-based services.*



## Source Code and Documentation

The repository contains the following project files:

| File | Description |
|---|---|
| `scripts/firebase_to_sheets.gs` | Firebase to Google Sheets automation |
| `lib/custom_functions/is_within_academy_radius.dart` | GPS geofence validation |
| `firebase/firestore.rules` | Firebase Firestore security rules |
| `docs/PROJECT_ARCHITECTURE.md` | System architecture and workflow |

## Project Repository

GitHub: https://github.com/mamillapallisaisujita/SmartAttend-GPS-Attendance-System

Note: The application frontend was developed using FlutterFlow. The repository includes the available custom code, automation scripts, security rules and documentation. It does not contain the complete FlutterFlow-generated application source code.
