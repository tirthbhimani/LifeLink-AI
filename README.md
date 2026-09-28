# 🩸 LifeLink AI

### AI-Powered Intelligent Blood Donation & Emergency Response Platform

LifeLink AI is a web-based blood donation and emergency response platform designed to connect **patients, blood donors, hospitals/blood banks, and administrators** through a centralized system.

The platform helps users create and manage blood requests, discover compatible donors, and provide intelligent donor matching based on blood-group compatibility, availability, urgency, eligibility, and location.

---

## 📌 Project Overview

During a medical emergency, finding a suitable and available blood donor quickly can be difficult. Donor information may also become outdated, and manually searching through donor lists can take valuable time.

**LifeLink AI** aims to simplify this process by providing a centralized digital platform where:

- Patients can create blood requests.
- Hospitals/Blood Banks can view blood requests.
- The system identifies compatible donors.
- Donors can view relevant emergency blood requests.
- User profiles and request information are stored securely using Firebase.
- An intelligent rule-based matching system ranks compatible donors.

> **Important:** The current PBL-I prototype uses a rule-based intelligent matching approach. It does not claim to use a trained Machine Learning model without sufficient real-world historical data.

---

# 🎯 Objectives

The main objectives of LifeLink AI are:

1. Provide a centralized platform for blood donation coordination.
2. Reduce the time required to identify compatible donors.
3. Maintain structured donor and patient information.
4. Provide role-based access for different users.
5. Use intelligent matching to prioritize suitable donors.
6. Allow hospitals/blood banks to monitor blood requests.
7. Improve the organization of emergency blood requests.
8. Provide a foundation for future AI/ML-based prediction and optimization.

---

# 👥 User Roles

LifeLink AI currently supports the following major roles:

### 🧑‍⚕️ Patient

Patients can:

- Register and log in.
- Manage their profile.
- Create blood requests.
- Specify blood group.
- Specify urgency.
- Specify required units.
- Specify location.
- View their submitted requests.
- Track request status.

---

### 🩸 Donor

Donors can:

- Register and log in.
- Maintain their donor profile.
- Specify blood group.
- Specify location.
- Specify availability.
- View emergency blood requests.
- See whether their blood group is compatible with a request.

---

### 🏥 Hospital / Blood Bank

Hospitals/Blood Banks can:

- Register and log in.
- Manage their profile.
- View blood requests.
- Search and filter requests.
- View request details.
- Open donor matching for a request.
- View compatible donor matches.
- Use the intelligent matching system.

---

### 🔐 Administrator

An administrator role is included in the project architecture for future platform management, monitoring, and reporting.

---

# 🤖 AI / Intelligent Matching

The current PBL-I version uses a **rule-based intelligent donor matching system**.

Instead of claiming a trained ML model without sufficient historical data, LifeLink AI uses predefined rules to identify and rank suitable donors.

### Matching Process

```text
Blood Request
      ↓
Validate Request
      ↓
Check Blood Group Compatibility
      ↓
Filter Incompatible Donors
      ↓
Evaluate Donor Availability
      ↓
Evaluate Eligibility
      ↓
Consider Emergency Urgency
      ↓
Consider Location
      ↓
Calculate Match Score
      ↓
Rank Compatible Donors

Matching Factors

The current matching logic considers:

Factor	Weight
Blood Group Compatibility	40%
Donor Availability	25%
Eligibility	20%
Emergency Urgency	10%
Location	5%

The system first applies blood-group compatibility as a mandatory condition and then ranks compatible donors using the remaining factors.

Future AI/ML Possibilities

With sufficient real-world historical data, future versions could include:

Blood demand prediction
Blood shortage prediction
Donor availability prediction
Intelligent emergency prioritization
Route optimization
Donor response prediction
Machine-learning-based matching
Analytics and forecasting

Medical eligibility and final donation decisions must always be verified by authorized medical professionals or blood-bank personnel.

Patient
   │
   │ Creates Blood Request
   ▼
LifeLink AI
   │
   │ Validates Request
   ▼
Hospital / Blood Bank
   │
   │ Opens Matching
   ▼
Intelligent Matching Engine
   │
   ├── Blood Compatibility
   ├── Availability
   ├── Eligibility
   ├── Urgency
   └── Location
   │
   ▼
Compatible Donors
   │
   ▼
Donor Emergency Request View
   │
   ▼
Hospital / Blood Bank Coordination

🛠️ Technology Stack
Frontend
HTML5
CSS3
JavaScript
Responsive Web Design
Backend / Cloud
Firebase Authentication
Firebase Firestore
Firebase Hosting (optional)
Intelligent System
Rule-Based Matching
Blood Group Compatibility Logic
Donor Ranking
Emergency Priority Logic
Development Tools
Visual Studio Code
Git
GitHub
Firebase Console


📁 Project Structure
LifeLink-AI/
│
├── index.html
├── login.html
├── register.html
│
├── patient/
│   ├── dashboard.html
│   ├── blood_requests.html
│   ├── my_request.html
│   ├── profile.html
│   ├── notification.html
│   └── hospitals.html
│
├── donor/
│   ├── dashboard.html
│   ├── emergency_request.html
│   ├── donation_history.html
│   ├── profile.html
│   └── hospitals.html
│
├── hospital/
│   ├── dashboard.html
│   ├── blood-requests.html
│   ├── donor-matches.html
│   ├── inventory.html
│   ├── donation-records.html
│   └── profile.html
│
├── admin/
│   ├── dashboard.html
│   ├── users.html
│   ├── requests.html
│   ├── donor-matching.html
│   └── reports.html
│
├── css/
│
├── js/
│   ├── auth-firebase.js
│   ├── auth-guard.js
│   ├── blood-request-service.js
│   ├── blood-compatibility.js
│   ├── donor-matching-service.js
│   └── profile-loader.js
│
├── firebase/
│   ├── firebase-config.js
│   ├── auth-service.js
│   └── firestore-service.js
│
└── assets/



🔐 Authentication

LifeLink AI uses Firebase Authentication for user authentication.

Users can register and log in using their account credentials.

Role-based access is used to redirect users to the appropriate dashboard.

Role Routing

Patient  → Patient Dashboard

Donor    → Donor Dashboard

Hospital → Hospital Dashboard

Admin    → Admin Dashboard

User profile information is stored in Cloud Firestore.

🗄️ Database

LifeLink AI uses Firebase Firestore as its database.

Important collections include:

users
bloodRequests

The user profile stores information such as:

uid
name
email
role
bloodGroup
location
availability

Blood requests contain information such as:

requestId
requesterId
requesterRole
bloodGroup
urgency
unitsRequired
location
status
createdAt

The exact fields may evolve as the project is developed further.

🩸 Blood Request System

Patients can create a blood request by providing:

Blood Group
Required Units
Urgency
Location
Additional request information

Example urgency levels:

Critical
High
Normal

The request is stored in Firestore and can be viewed by authorized hospital/blood-bank users.

🔎 Donor Matching

Hospitals/Blood Banks can select a blood request and open the donor matching page.

The system:

Retrieves available donor profiles.
Checks blood-group compatibility.
Removes incompatible donors from matching results.
Evaluates donor availability.
Evaluates eligibility information.
Considers request urgency.
Considers location.
Calculates a matching score.
Displays compatible donors in ranked order.
📊 Current PBL-I Features
Completed Core Features
 Firebase Authentication
 Patient Registration/Login
 Donor Registration/Login
 Hospital Registration/Login
 Role-Based Dashboard
 Firestore User Profiles
 Patient Blood Request Creation
 Patient My Requests
 Hospital Blood Request Viewing
 Request Search/Filtering
 Blood Group Compatibility
 Rule-Based Donor Matching
 Donor Availability Consideration
 Emergency Priority Logic
 Location-Based Matching Factor
 Donor Emergency Request View
 Hospital Directory
 Basic Real-Data Dashboard Information
🚧 Future Development

The following features can be extended in future versions:

 Donor Accept / Decline workflow
 Donation records
 Blood inventory management
 Real-time notifications
 Email/SMS notifications
 Advanced hospital coordination
 Blood shortage prediction
 ML-based donor matching
 Route optimization
 Advanced analytics
 Blood demand forecasting
 Mobile application
 Production-level security and validation
🧪 PBL-I Prototype Scope

This project is currently developed as a PBL-I prototype.

The focus of this version is demonstrating the core system architecture and workflow:

Authentication
      ↓
Role-Based Access
      ↓
User Profiles
      ↓
Blood Request
      ↓
Hospital Request Management
      ↓
Intelligent Donor Matching
      ↓
Donor Emergency View

Advanced medical, inventory, notification, and machine-learning features are planned for future development.

🧑‍💻 Installation & Setup
1. Clone the Repository
git clone https://github.com/tirthbhimani/LifeLink-AI.git

Move into the project directory:

cd LifeLink-AI
2. Firebase Setup

Create a Firebase project from the Firebase Console.

Enable:

Authentication
Firestore Database

Configure Authentication according to the login method used by the application.

3. Firebase Configuration

Open:

firebase/firebase-config.js

Add your Firebase project configuration.

Example:

const firebaseConfig = {
    apiKey: "YOUR_API_KEY",
    authDomain: "YOUR_PROJECT.firebaseapp.com",
    projectId: "YOUR_PROJECT_ID",
    storageBucket: "YOUR_PROJECT.appspot.com",
    messagingSenderId: "YOUR_SENDER_ID",
    appId: "YOUR_APP_ID"
};

Do not publish private credentials or service-account keys in the repository.

4. Run the Project

Because the project uses Firebase and browser modules, it is recommended to run it using a local development server.

For example, using VS Code:

Install Live Server
        ↓
Open index.html
        ↓
Right Click
        ↓
Open with Live Server

The application will open in the browser.

🔒 Security Considerations

LifeLink AI handles potentially sensitive healthcare-related information.

For a production deployment:

Use strict Firestore Security Rules.
Validate all user input.
Never expose Firebase Admin SDK credentials.
Never store passwords manually.
Use Firebase Authentication.
Restrict access based on user roles.
Protect sensitive patient information.
Use HTTPS.
Add proper audit logging.
Follow applicable healthcare and data-protection requirements.

The current project is an educational PBL prototype and should not be treated as a production medical system.

⚠️ Medical Safety Disclaimer

LifeLink AI is an educational technology prototype designed to support blood donation coordination.

The matching system provides decision-support only.

It does not replace:

Medical professionals
Blood-bank staff
Laboratory testing
Cross-matching procedures
Medical eligibility assessment
Emergency medical services

Final donor eligibility, blood compatibility confirmation, and donation decisions must be handled by authorized medical or blood-bank personnel.

🌍 Social Impact

LifeLink AI is designed around the goal of improving coordination during blood emergencies.

The project supports the broader objective of:

SDG 3 – Good Health and Well-Being

Potential social benefits include:

Faster identification of potential donors
Better organization of blood requests
Improved donor coordination
Digital record management
Better emergency-response coordination
Foundation for data-driven blood demand analysis
📚 References
Indian Red Cross Society – Blood Centre

https://indianredcross.org/ircs/program/BloodBank

e-RaktKosh – Government of India

https://eraktkosh.mohfw.gov.in/

Ministry of Health & Family Welfare

https://www.mohfw.gov.in/

National Health Authority

https://nha.gov.in/

PubMed – Blood Donor Matching Research

https://pubmed.ncbi.nlm.nih.gov/?term=blood+donor+matching

PubMed – Blood Inventory Management Research

https://pubmed.ncbi.nlm.nih.gov/?term=blood+inventory+management

👨‍💻 Development Team

LifeLink AI – PBL Project

A team-based academic project focused on:

Healthcare
+
Artificial Intelligence
+
Blood Donation
+
Emergency Response
+
Social Impact
📌 Project Status

Current Status: PBL-I Prototype

Version: 1.0 – PBL-I Core Prototype

Platform: Web Application

Backend: Firebase

Database: Cloud Firestore

Authentication: Firebase Authentication

AI Approach: Rule-Based Intelligent Matching

🩸 LifeLink AI
Connecting Blood Requests With Potential Donors Through Intelligent Digital Coordination.

Built for academic learning, social impact, and future AI-powered healthcare innovation.
 
