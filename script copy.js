if (window.location.pathname.includes("dashboard.html")) {

    const loggedIn =
        localStorage.getItem("patientLoggedIn");

    if (loggedIn !== "true") {
        window.location.href = "login.html";
    }
}
const logoutButton = document.querySelector(".logout-btn");

if (logoutButton) {
    logoutButton.addEventListener("click", function() {
        localStorage.removeItem("patientLoggedIn");
    });
}

const loginForm = document.querySelector(".login-form"); 
const registerForm = document.querySelector(".register-form");
const confirmAppointment = document.getElementById("confirmAppointment");
const appointmentList = document.getElementById("appointmentList");


// =========================
// LOGIN
// =========================

// Login authentication is now handled by login.php.
// No JavaScript submit handler is needed here.



// =========================
// REGISTRATION
// =========================

if (registerForm) {
    registerForm.addEventListener("submit", function(event) {

        const fullname =
            document.getElementById("fullname").value.trim();

        const email =
            document.getElementById("email").value.trim();

        const phone =
            document.getElementById("phone").value.trim();

        const password =
            document.getElementById("password").value;

        const confirmPassword =
            document.getElementById("confirm-password").value;

        if (!fullname || !email || !phone || !password) {
            event.preventDefault();
            alert("Please fill in all required fields.");
            return;
        }

        if (password !== confirmPassword) {
            event.preventDefault();
            alert("Passwords do not match.");
            return;
        }

        // Allow the form to submit to register.php.
        // PHP will save the patient's information in MySQL.
    });
}



// =========================
// BOOK APPOINTMENT
// =========================

const dateInput = document.getElementById("date");

if (dateInput) {
    const today = new Date().toISOString().split("T")[0];
    dateInput.min = today;
}
const timeInput = document.getElementById("time");
if (dateInput && timeInput) {
    dateInput.addEventListener("change", function() {

        const today = new Date().toISOString().split("T")[0];

        const options = timeInput.querySelectorAll("option");

        options.forEach(option => {
            option.disabled = false;
        });

        if (this.value === today) {

            const now = new Date();
            const currentMinutes =
                now.getHours() * 60 + now.getMinutes();

            options.forEach(option => {

                if (!option.value) return;

                const [hours, minutes] = option.value.split(":");
                const optionMinutes =
                    parseInt(hours) * 60 + parseInt(minutes);

                if (optionMinutes <= currentMinutes) {
                    option.disabled = true;
                }
            });
        }
    });
}

if (confirmAppointment) {
    confirmAppointment.addEventListener("click", function() {

        const doctorSelect = document.getElementById("doctor");
        const doctor = doctorSelect.options[doctorSelect.selectedIndex].text;

        const date = document.getElementById("date").value;
        const time = document.getElementById("time").value;
        const appointmentType = document.getElementById("appointment-type").value;
        const fullname = document.getElementById("fullname").value.trim();
        const phone = document.getElementById("phone").value.trim();
        const reason = document.getElementById("reason").value.trim();

        if (
            !doctor ||
            !date ||
            !time ||
            !appointmentType ||
            !fullname ||
            !phone ||
            !reason
        ) {
            alert("Please fill in all appointment details.");
            return;
        }

        const appointment = {
            doctor: doctor,
            date: date,
            time: time,
            appointmentType: appointmentType,
            fullname: fullname,
            phone: phone,
            reason: reason
        };
        const existingAppointments =
    JSON.parse(localStorage.getItem("appointments")) || [];

const alreadyBooked = existingAppointments.some(existingAppointment =>
    existingAppointment.doctor === doctor &&
    existingAppointment.date === date &&
    existingAppointment.time === time
);

if (alreadyBooked) {
    alert("This doctor is already booked for the selected date and time. Please choose another time.");
    return;
}

        let appointments = JSON.parse(localStorage.getItem("appointments")) || [];

appointments.push(appointment);

localStorage.setItem("appointments", JSON.stringify(appointments));

        alert("Appointment confirmed successfully!");
    });
}


// =========================
// DISPLAY APPOINTMENT
// =========================

if (appointmentList) {

    const savedAppointments = JSON.parse(localStorage.getItem("appointments")) || [];

    if (savedAppointments.length === 0) {

        appointmentList.innerHTML = `
            <div class="no-appointment">
                <h2>No Appointment Found</h2>
                <p>You have not booked an appointment yet.</p>
                <a href="appointment.html">Book an Appointment</a>
            </div>
        `;

    } else {

        const appointments = savedAppointments;

        appointmentList.innerHTML = appointments.map((appointment, index) => `
    <div class="appointment-card">

        <h2>Appointment ${index + 1}</h2>

        <p><strong>Doctor:</strong> ${appointment.doctor}</p>

        <p><strong>Date:</strong> ${new Date(appointment.date).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric"
})}</p>

        <p><strong>Time:</strong> ${new Date(`1970-01-01T${appointment.time}`).toLocaleTimeString("en-US", {
    hour: "numeric",
    minute: "2-digit"
})}</p>

        <p><strong>Appointment Type:</strong> ${appointment.appointmentType}</p>

        <p><strong>Patient:</strong> ${appointment.fullname}</p>

        <p><strong>Phone:</strong> ${appointment.phone}</p>

        <p><strong>Reason:</strong> ${appointment.reason}</p>

        <div class="appointment-status">
    <span>✓</span> Appointment Confirmed
    <strong>Upcoming</strong>
</div>

        <button class="cancel-appointment" data-index="${index}">
            Cancel Appointment
        </button>

    </div>
`).join("");

        const cancelButtons = document.querySelectorAll(".cancel-appointment");

cancelButtons.forEach(button => {

    button.addEventListener("click", function() {

        const index = this.getAttribute("data-index");

        const confirmCancel = confirm(
            "Are you sure you want to cancel this appointment?"
        );

        if (confirmCancel) {

            appointments.splice(index, 1);

            localStorage.setItem(
                "appointments",
                JSON.stringify(appointments)
            );

            alert("Appointment cancelled successfully.");

            location.reload();
        }
    });

});
    }
}
// =========================
// DASHBOARD
// =========================

const appointmentCount = document.getElementById("appointmentCount");

if (appointmentCount) {

    const appointments =
        JSON.parse(localStorage.getItem("appointments")) || [];

    appointmentCount.textContent = appointments.length;
}
const medicationCount = document.getElementById("medicationCount");

if (medicationCount) {

    const medications =
        JSON.parse(localStorage.getItem("medications")) || [];

    medicationCount.textContent = medications.length;
}
const nextMedication = document.getElementById("nextMedication");

if (nextMedication) {

    const medications =
        JSON.parse(localStorage.getItem("medications")) || [];

    if (medications.length > 0) {

        const sortedMedications = [...medications].sort((a, b) => {
            return a.medicationTime.localeCompare(b.medicationTime);
        });

        const medication = sortedMedications[0];
        const formattedMedicationTime =
    new Date(`1970-01-01T${medication.medicationTime}`)
        .toLocaleTimeString("en-US", {
            hour: "numeric",
            minute: "2-digit"
        });

        nextMedication.innerHTML =
    `<strong>${medication.medicineName}</strong><br>
    ${medication.dosage} • ${formattedMedicationTime}`;

    } else {

        nextMedication.textContent =
            "No medication reminder set.";

    }
}

const patientName = document.getElementById("patientName");

if (patientName) {

    fetch("session_data.php")
        .then(response => {
            if (!response.ok) {
                throw new Error("Unable to retrieve patient session.");
            }
            return response.json();
        })
        .then(data => {
            const savedName = data.full_name;

            patientName.textContent = savedName
                .toLowerCase()
                .replace(/\b\w/g, letter => letter.toUpperCase());
        })
        .catch(error => {
            console.error("Dashboard error:", error);
            patientName.textContent = "Please log in again.";
        });

}

const profileName = document.getElementById("profileName");
const profileEmail = document.getElementById("profileEmail");
const profilePhone = document.getElementById("profilePhone");

if (profileName) {
    profileName.textContent =
        localStorage.getItem("patientName") || "Not available";
}

if (profileEmail) {
    profileEmail.textContent =
        localStorage.getItem("patientEmail") || "Not available";
}

if (profilePhone) {
    profilePhone.textContent =
        localStorage.getItem("patientPhone") || "Not available";
}

// =========================
// PATIENT PROFILE
// =========================

const editProfile = document.getElementById("editProfile");
const editProfileForm = document.getElementById("editProfileForm");
const saveProfile = document.getElementById("saveProfile");

let patientProfile = {};

function loadPatientProfile() {

    fetch("session_data.php")
        .then(response => {
            if (!response.ok) {
                throw new Error("Unable to load patient profile.");
            }
            return response.json();
        })
        .then(data => {

            patientProfile = data;

            document.getElementById("profileName").textContent = data.full_name;
            document.getElementById("profileEmail").textContent = data.email;
            document.getElementById("profilePhone").textContent = data.phone;

            document.getElementById("patientName").textContent =
                data.full_name.toLowerCase().replace(/\b\w/g, letter => letter.toUpperCase());

        })
        .catch(error => {
            console.error(error);
        });
}

if (editProfile && editProfileForm) {

    editProfile.addEventListener("click", function() {

        editProfileForm.style.display = "block";

        document.getElementById("editName").value = patientProfile.full_name || "";
        document.getElementById("editEmail").value = patientProfile.email || "";
        document.getElementById("editPhone").value = patientProfile.phone || "";

    });
}

if (saveProfile) {

    saveProfile.addEventListener("click", function() {

        const formData = new FormData();

        formData.append("name", document.getElementById("editName").value.trim());
        formData.append("email", document.getElementById("editEmail").value.trim());
        formData.append("phone", document.getElementById("editPhone").value.trim());

        
fetch("update_profile.php", {
    method: "POST",
    body: formData
})
.then(async response => {
    const result = await response.text();

    console.log("Server response:", result);

    try {
        const data = JSON.parse(result);
        alert(JSON.stringify(data, null, 2));

        if (data.success) {
            loadPatientProfile();
            editProfileForm.style.display = "none";
        }
    } catch (error) {
        alert("PHP RESPONSE:\n" + result);
    }
})
.catch(error => {
    console.error("Update error:", error);
    alert("Request failed: " + error.message);
});


// Load profile when dashboard opens
if (document.getElementById("patientName")) {
    loadPatientProfile();
}

const nextAppointment = document.getElementById("nextAppointment");

if (nextAppointment) {

    const appointments =
        JSON.parse(localStorage.getItem("appointments")) || [];

    if (appointments.length > 0) {

        const upcoming = appointments
            .filter(appointment => {
                const appointmentDate =
                    new Date(`${appointment.date}T${appointment.time}`);

                return appointmentDate >= new Date();
            })
            .sort((a, b) => {
                return new Date(`${a.date}T${a.time}`) -
                       new Date(`${b.date}T${b.time}`);
            });

        if (upcoming.length > 0) {

            const appointment = upcoming[0];

            const formattedDate =
                new Date(appointment.date).toLocaleDateString("en-GB", {
                    day: "numeric",
                    month: "long",
                    year: "numeric"
                });

            const formattedTime =
                new Date(`1970-01-01T${appointment.time}`)
                    .toLocaleTimeString("en-US", {
                        hour: "numeric",
                        minute: "2-digit"
                    });

            nextAppointment.innerHTML =
    `<strong>${appointment.doctor}</strong><br>
    ${formattedDate} at ${formattedTime}`;

        } else {

            nextAppointment.textContent =
                "No upcoming appointment.";
        }
    }
}
// =========================
// MEDICATION REMINDERS
// =========================

const addMedication = document.getElementById("addMedication");
const medicationList = document.getElementById("medicationList");

if (addMedication) {

    addMedication.addEventListener("click", function() {

        const medicineName =
            document.getElementById("medicine-name").value.trim();

        const dosage =
            document.getElementById("dosage").value.trim();

        const medicationTime =
            document.getElementById("medication-time").value;

        const frequency =
            document.getElementById("frequency").value;

        if (
            !medicineName ||
            !dosage ||
            !medicationTime ||
            !frequency
        ) {
            alert("Please fill in all medication details.");
            return;
        }

        const medication = {
            medicineName: medicineName,
            dosage: dosage,
            medicationTime: medicationTime,
            frequency: frequency
        };

        let medications =
            JSON.parse(localStorage.getItem("medications")) || [];

        medications.push(medication);

        localStorage.setItem(
            "medications",
            JSON.stringify(medications)
        );

        alert("Medication reminder added successfully.");

        location.reload();
    });
}
// =========================
// DISPLAY MEDICATIONS
// =========================

if (medicationList) {

    const savedMedications =
        JSON.parse(localStorage.getItem("medications")) || [];

    if (savedMedications.length === 0) {

        medicationList.innerHTML = `
            <div class="no-medication">
                <h3>No Medications Added</h3>
                <p>Your medication reminders will appear here.</p>
            </div>
        `;

    } else {

        medicationList.innerHTML = savedMedications.map((medication, index) => `
            <div class="medication-card">

    <div class="medication-card-header">
        <h3>${medication.medicineName}</h3>
        <span class="reminder-active">Reminder Set</span>
    </div>

                <p>
                    <strong>Dosage:</strong>
                    ${medication.dosage}
                </p>

                <p>
                    <strong>Time:</strong>
                    ${new Date(`1970-01-01T${medication.medicationTime}`)
                        .toLocaleTimeString("en-US", {
                            hour: "numeric",
                            minute: "2-digit"
                        })}
                </p>

                <p>
    <strong>Frequency:</strong>
    ${medication.frequency
        .replace("once-daily", "Once daily")
        .replace("twice-daily", "Twice daily")
        .replace("three-times-daily", "Three times daily")}
</p>

                <button
                    class="delete-medication"
                    data-index="${index}">
                    Remove Medication
                </button>

            </div>
        `).join("");
    }
}
// =========================
// REMOVE MEDICATION
// =========================

if (medicationList) {

    const deleteButtons =
        document.querySelectorAll(".delete-medication");

    deleteButtons.forEach(button => {

        button.addEventListener("click", function() {

            const index = this.getAttribute("data-index");

            const confirmDelete = confirm(
                "Are you sure you want to remove this medication?"
            );

            if (confirmDelete) {

                let medications =
                    JSON.parse(localStorage.getItem("medications")) || [];

                medications.splice(index, 1);

                localStorage.setItem(
                    "medications",
                    JSON.stringify(medications)
                );

                alert("Medication removed successfully.");

                location.reload();
            }
        });
    });
}
// =========================
// MEDICATION REMINDER CHECK
// =========================
let remindedMedications =
    JSON.parse(localStorage.getItem("remindedMedications")) || {};
setInterval(function() {

    const medications =
        JSON.parse(localStorage.getItem("medications")) || [];

    const now = new Date();

    const currentHour =
        String(now.getHours()).padStart(2, "0");

    const currentMinute =
        String(now.getMinutes()).padStart(2, "0");

    const currentTime = `${currentHour}:${currentMinute}`;

    medications.forEach(medication => {

        const todayKey = new Date().toISOString().split("T")[0];

const reminderKey =
    `${todayKey}-${medication.medicineName}-${medication.medicationTime}`;

if (
    medication.medicationTime === currentTime &&
    !remindedMedications[reminderKey]
) {

    alert(
        `Medication Reminder: Take ${medication.medicineName} (${medication.dosage}).`
    );

    remindedMedications[reminderKey] = true;
    localStorage.setItem(
    "remindedMedications",
    JSON.stringify(remindedMedications)
);
}

    });

}, 5000);