
<?php

session_start();

if (!isset($_SESSION["user_id"])) {
    header("Location: login.html");
    exit;
}

?>
<!DOCTYPE html>
<html lang="en">

<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">

    <title>Dashboard | MedSchedule</title>

    <link rel="stylesheet" href="style.css">

    <style>
        /* MEDSCHEDULE DASHBOARD - BUK BLUE THEME */

        body.ms-dashboard {
            margin: 0;
            background: #f1f5fa;
            color: #19324b;
            font-family: "Segoe UI", Arial, sans-serif;
        }

        .ms-dashboard * {
            box-sizing: border-box;
        }

        /* TOP NAVIGATION */

        .ms-dashboard .ms-navbar {
            display: flex;
            align-items: center;
            justify-content: space-between;
            flex-wrap: wrap;
            gap: 18px;
            padding: 13px 5%;
            background: #ffffff;
            border-bottom: 1px solid #e1e9f1;
            box-shadow: 0 3px 12px rgba(0, 45, 85, 0.04);
        }

        .ms-dashboard .ms-brand {
            display: flex;
            align-items: center;
            gap: 11px;
            color: #082b4c;
            text-decoration: none;
            font-size: 22px;
            font-weight: 750;
            white-space: nowrap;
        }

        .ms-dashboard .ms-brand img {
            width: 43px;
            height: 43px;
            object-fit: contain;
        }

        .ms-dashboard .ms-nav-links {
            display: flex;
            align-items: center;
            justify-content: center;
            flex-wrap: wrap;
            gap: 22px;
            margin: 0;
            padding: 0;
            list-style: none;
        }

        .ms-dashboard .ms-nav-links a {
            color: #526b82;
            font-size: 13px;
            font-weight: 600;
            text-decoration: none;
            transition: color 0.2s;
        }

        .ms-dashboard .ms-nav-links a:hover,
        .ms-dashboard .ms-nav-links a.active {
            color: #07558f;
        }

        .ms-dashboard .ms-nav-links .ms-logout {
            padding: 9px 16px;
            border-radius: 5px;
            background: #003b70;
            color: #ffffff;
        }

        .ms-dashboard .ms-nav-links .ms-logout:hover {
            background: #07558f;
            color: #ffffff;
        }

        /* MAIN DASHBOARD */

        .ms-dashboard .dashboard-page {
            width: 100%;
            max-width: 1200px;
            margin: 0 auto;
            padding: 42px 25px 65px;
        }

        .ms-dashboard .dashboard-header {
            margin-bottom: 32px;
        }

        .ms-dashboard .section-label {
            margin: 0 0 10px;
            color: #1769aa;
            font-size: 11px;
            font-weight: 800;
            letter-spacing: 1.8px;
        }

        .ms-dashboard .dashboard-header h1 {
            margin: 0 0 10px;
            color: #082b4c;
            font-size: 31px;
            line-height: 1.3;
        }

        .ms-dashboard .dashboard-header h1 span {
            color: #1769aa;
        }

        .ms-dashboard .dashboard-header > p:last-child {
            margin: 0;
            color: #718399;
            font-size: 14px;
            line-height: 1.7;
        }

        /* DASHBOARD CARDS */

        .ms-dashboard .dashboard-container {
            display: grid;
            grid-template-columns: repeat(2, minmax(0, 1fr));
            gap: 22px;
        }

        .ms-dashboard .dashboard-card {
            min-width: 0;
            padding: 25px;
            background: #ffffff;
            border: 1px solid #e1e9f1;
            border-radius: 10px;
            box-shadow: 0 5px 18px rgba(0, 45, 85, 0.045);
        }

        .ms-dashboard .dashboard-card-header {
            display: flex;
            align-items: center;
            justify-content: space-between;
            gap: 12px;
            margin-bottom: 20px;
        }

        .ms-dashboard .dashboard-card h2 {
            margin: 0;
            color: #082b4c;
            font-size: 18px;
        }

        .ms-dashboard .dashboard-card-icon {
            display: inline-flex;
            width: 42px;
            height: 42px;
            align-items: center;
            justify-content: center;
            border-radius: 9px;
            background: #eaf2fa;
            font-size: 20px;
        }

        .ms-dashboard .dashboard-card h3 {
            margin: 0;
            color: #07558f;
            font-size: 32px;
            font-weight: 750;
        }

        .ms-dashboard .card-label {
            margin: 5px 0 20px;
            color: #718399;
            font-size: 11px;
            font-weight: 700;
            letter-spacing: 1px;
        }

        .ms-dashboard .dashboard-card > p:not(.card-label) {
            color: #65798c;
            font-size: 14px;
            line-height: 1.7;
        }

        .ms-dashboard .next-appointment-box,
        .ms-dashboard .next-medication-box {
            margin: 18px 0;
            padding: 15px;
            border-left: 3px solid #1769aa;
            border-radius: 5px;
            background: #f1f6fb;
        }

        .ms-dashboard .next-label {
            color: #1769aa;
            font-size: 10px;
            font-weight: 800;
            letter-spacing: 1px;
        }

        .ms-dashboard .next-appointment-box p,
        .ms-dashboard .next-medication-box p {
            margin: 8px 0 0;
            color: #526b82;
            font-size: 13px;
            line-height: 1.7;
        }

        .ms-dashboard .dashboard-card > a {
            display: inline-block;
            margin-top: 5px;
            color: #07558f;
            font-size: 13px;
            font-weight: 700;
            text-decoration: none;
        }

        .ms-dashboard .dashboard-card > a:hover {
            text-decoration: underline;
        }

        /* PROFILE CARD */

        .ms-dashboard .profile-card {
            grid-column: 1 / -1;
        }

        .ms-dashboard .profile-card > h2 {
            margin-bottom: 17px;
        }

        .ms-dashboard .edit-profile-btn,
        .ms-dashboard .save-profile-btn {
            display: inline-block;
            padding: 10px 18px;
            border: none;
            border-radius: 5px;
            background: #003b70;
            color: #ffffff;
            font-size: 13px;
            font-weight: 650;
            cursor: pointer;
        }

        .ms-dashboard .edit-profile-btn:hover,
        .ms-dashboard .save-profile-btn:hover {
            background: #07558f;
        }

        .ms-dashboard .edit-profile-form {
            display: none;
            max-width: 550px;
            margin: 20px 0;
            padding: 20px;
            border: 1px solid #e1e9f1;
            border-radius: 8px;
            background: #f8fbfe;
        }

        .ms-dashboard .edit-profile-form .form-group {
            margin-bottom: 15px;
        }

        .ms-dashboard .edit-profile-form label {
            display: block;
            margin-bottom: 7px;
            color: #29445e;
            font-size: 13px;
            font-weight: 650;
        }

        .ms-dashboard .edit-profile-form input {
            width: 100%;
            min-height: 42px;
            padding: 10px 12px;
            border: 1px solid #d6e0ea;
            border-radius: 5px;
            background: #ffffff;
            color: #19324b;
            font-size: 14px;
            outline: none;
        }

        .ms-dashboard .edit-profile-form input:focus {
            border-color: #1769aa;
            box-shadow: 0 0 0 3px rgba(23, 105, 170, 0.10);
        }

        .ms-dashboard .profile-info {
            display: grid;
            grid-template-columns: repeat(3, minmax(0, 1fr));
            gap: 15px;
            margin-top: 23px;
        }

        .ms-dashboard .profile-info p {
            display: flex;
            flex-direction: column;
            gap: 7px;
            margin: 0;
            padding: 15px;
            border: 1px solid #e5edf5;
            border-radius: 6px;
            background: #fbfdff;
            overflow-wrap: anywhere;
        }

        .ms-dashboard .profile-info strong {
            color: #718399;
            font-size: 11px;
            font-weight: 700;
            text-transform: uppercase;
            letter-spacing: 0.5px;
        }

        .ms-dashboard .profile-info span {
            color: #19324b;
            font-size: 14px;
            font-weight: 600;
        }

        /* RESPONSIVE LAYOUT */

        @media (max-width: 850px) {
            .ms-dashboard .ms-navbar {
                justify-content: center;
            }

            .ms-dashboard .ms-nav-links {
                gap: 15px;
            }
        }

        @media (max-width: 650px) {
            .ms-dashboard .dashboard-container {
                grid-template-columns: 1fr;
            }

            .ms-dashboard .profile-card {
                grid-column: auto;
            }

            .ms-dashboard .profile-info {
                grid-template-columns: 1fr;
            }

            .ms-dashboard .dashboard-page {
                padding: 30px 16px 45px;
            }

            .ms-dashboard .dashboard-header h1 {
                font-size: 26px;
            }
        }

        @media (max-width: 430px) {
            .ms-dashboard .ms-brand {
                font-size: 19px;
            }

            .ms-dashboard .ms-nav-links {
                gap: 12px;
            }

            .ms-dashboard .ms-nav-links a {
                font-size: 12px;
            }

            .ms-dashboard .dashboard-card {
                padding: 20px;
            }
        }

/* FIX DASHBOARD ACTION LINKS */

.ms-dashboard .dashboard-card > a,
.ms-dashboard .next-appointment-box a {
    display: inline-flex !important;
    align-items: center;
    justify-content: center;
    width: fit-content;
    max-width: 100%;
    min-height: 40px;
    padding: 10px 18px !important;
    margin-top: 10px;
    background: #003b70 !important;
    color: #ffffff !important;
    border: none !important;
    border-radius: 5px;
    font-size: 13px !important;
    font-weight: 600;
    line-height: 1.4;
    text-align: center;
    text-decoration: none !important;
    white-space: normal;
    overflow-wrap: anywhere;
    box-shadow: none !important;
}

.ms-dashboard .dashboard-card > a:hover,
.ms-dashboard .next-appointment-box a:hover {
    background: #07558f !important;
    color: #ffffff !important;
    text-decoration: none !important;
}

    </style>
</head>

<body class="ms-dashboard">

    <nav class="ms-navbar">

        <a href="dashboard.php" class="ms-brand">
            <img src="images/buk-logo.jpg"
                 alt="Bayero University Kano Logo">
            <span>MedSchedule</span>
        </a>

        <ul class="ms-nav-links">
            <li><a href="index.html">Home</a></li>
            <li><a href="appointment.html">Book Appointment</a></li>
            <li><a href="my-appointments.html">My Appointments</a></li>
            <li><a href="medication.html">Medication</a></li>
            <li><a href="dashboard.php" class="active">Dashboard</a></li>
            <li><a href="logout.php" class="ms-logout">Logout</a></li>
        </ul>

    </nav>

    <main class="dashboard-page">

        <div class="dashboard-header">

            <p class="section-label">PATIENT DASHBOARD</p>

            <h1>Welcome, <span id="patientName">Patient</span></h1>

            <p>
                Manage your appointments and medications from one place.
            </p>

        </div>

        <div class="dashboard-container">

            <div class="dashboard-card appointment-dashboard-card">

                <div class="dashboard-card-header">
                    <h2>Appointments</h2>
                    <span class="dashboard-card-icon">📅</span>
                </div>

                <h3 id="appointmentCount">0</h3>

                <p class="card-label">Total Appointments</p>

                <div class="next-appointment-box">

                    <span class="next-label">NEXT APPOINTMENT</span>

                    <p id="nextAppointment">
                        No upcoming appointment.
                        <a href="appointment.html">Book one now</a>.
                    </p>

                </div>

                <a href="my-appointments.html">View Appointments</a>

            </div>

            <div class="dashboard-card medication-dashboard-card">

                <div class="dashboard-card-header">
                    <h2>Medications</h2>
                    <span class="dashboard-card-icon">💊</span>
                </div>

                <h3 id="medicationCount">0</h3>

                <p class="card-label">TOTAL MEDICATIONS</p>

                <div class="next-medication-box">

                    <span class="next-label">NEXT REMINDER</span>

                    <p id="nextMedication">
                        No medication reminder set.
                    </p>

                </div>

                <a href="medication.html">Manage Medications</a>

            </div>

            <div class="dashboard-card">

                <div class="dashboard-card-header">
                    <h2>Book Appointment</h2>
                    <span class="dashboard-card-icon">➕</span>
                </div>

                <p>
                    Schedule a new appointment with your preferred doctor.
                </p>

                <a href="appointment.html">Book Now</a>

            </div>

            <div class="dashboard-card profile-card">

                <h2>My Profile</h2>

                <button type="button"
                        class="edit-profile-btn"
                        id="editProfile">
                    Edit Profile
                </button>

                <div class="edit-profile-form" id="editProfileForm">

                    <div class="form-group">
                        <label for="editName">Full Name</label>
                        <input type="text" id="editName">
                    </div>

                    <div class="form-group">
                        <label for="editEmail">Email Address</label>
                        <input type="email" id="editEmail">
                    </div>

                    <div class="form-group">
                        <label for="editPhone">Phone Number</label>
                        <input type="tel" id="editPhone">
                    </div>

                    <button type="button"
                            class="save-profile-btn"
                            id="saveProfile">
                        Save Changes
                    </button>

                </div>

                <div class="profile-info">

                    <p>
                        <strong>Full Name</strong>
                        <span id="profileName">Patient</span>
                    </p>

                    <p>
                        <strong>Email Address</strong>
                        <span id="profileEmail">Not available</span>
                    </p>

                    <p>
                        <strong>Phone Number</strong>
                        <span id="profilePhone">Not available</span>
                    </p>

                </div>

            </div>

        </div>

    </main>

    <script src="script.js"></script>

</body>

</html>
