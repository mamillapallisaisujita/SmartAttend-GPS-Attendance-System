# SmartAttend – GPS-Based Employee Attendance Management System

GPS-Based Employee Attendance Management System using FlutterFlow, Firebase and Google Sheets.

## Project Overview

SmartAttend is a web-based employee attendance management system developed using FlutterFlow, Firebase and Google Sheets. It helps organizations manage employee attendance digitally through GPS location verification, cloud database storage and automated reporting.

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
| GitHub | Source code and version control |

## System Architecture

1. FlutterFlow provides the employee-facing web application.
2. Firebase Authentication manages employee login.
3. GPS captures the employee's current location.
4. Geofence validation checks whether the employee is within the configured 900-metre radius.
5. Cloud Firestore stores attendance records.
6. Google Apps Script retrieves attendance data through the Firestore REST API.
7. Google Sheets receives synchronized attendance records.
8. Formulas calculate working hours, late arrivals, early departures and overtime.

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

## Screenshots

### 1. SmartAttend – Mobile Application Preview

![SmartAttend Mobile Application](Screenshot%20%28411%29.png)

### 2. SmartAttend – Google Sheets Attendance Report

![SmartAttend Attendance Report](Screenshot%20%28413%29.png)

### 3. SmartAttend – Google Sheets Attendance Report

![SmartAttend Attendance Dashboard](Screenshot%20%28414%29.png)

## Source Code and Documentation

| File | Description |
|---|---|
| `scripts/firebase_to_sheets.gs` | Firebase to Google Sheets automation |
| `lib/custom_functions/is_within_academy_radius.dart` | GPS geofence validation |
| `firebase/firestore.rules` | Firebase Firestore security rules |
| `docs/PROJECT_ARCHITECTURE.md` | System architecture and workflow |

## Project Status

- Web application published.
- Check In and Check Out tested.
- GPS location capture tested.
- Firebase database integration tested.
- Automatic Google Sheets synchronization tested.
- Employee account rollout and additional validation pending.

## Live Application

The application is deployed using FlutterFlow.

## GitHub Repository

[SmartAttend-GPS-Attendance-System](https://github.com/mamillapallisaisujita/SmartAttend-GPS-Attendance-System)

## Developer

**Sai Sujita Mamillapalli**

Project: SmartAttend – GPS-Based Employee Attendance Management System.

---

*This project was developed as a practical employee attendance automation solution using low-code application development and cloud-based services.*

**Note:** The application frontend was developed using FlutterFlow. This repository contains the available custom code, automation scripts, Firebase security rules and project documentation. It does not contain the complete FlutterFlow-generated application source code.
