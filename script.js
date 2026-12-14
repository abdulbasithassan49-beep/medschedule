
// ==========================================
// MEDSCHEDULE - MAIN JAVASCRIPT
// ==========================================


// ==========================================
// LOGOUT
// ==========================================

const logoutButton = document.querySelector(".logout-btn");

if (logoutButton) {
    logoutButton.addEventListener("click", function() {
        localStorage.removeItem("patientLoggedIn");
    });
}


// ==========================================
// ELEMENT REFERENCES
// ==========================================

const registerForm = document.querySelector(".register-form");
const confirmAppointment = document.getElementById("confirmAppointment");
const appointmentList = document.getElementById("appointmentList");


// ==========================================
// REGISTRATION VALIDATION
// ==========================================

if (registerForm) {

    registerForm.addEventListener("submit", function(event) {

        const fullname = document.getElementById("fullname").value.trim();
        const email = document.getElementById("email").value.trim();
        const phone = document.getElementById("phone").value.trim();
        const password = document.getElementById("password").value;
        const confirmPassword = document.getElementById("confirm-password").value;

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

    });

}


// ==========================================
// APPOINTMENT DATE AND TIME
// ==========================================

const dateInput = document.getElementById("date");
const timeInput = document.getElementById("time");

if (dateInput) {

    const today = new Date().toISOString().split("T")[0];
    dateInput.min = today;

}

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



// ==========================================
// BOOK APPOINTMENT
// ==========================================

if (confirmAppointment) {

    confirmAppointment.addEventListener("click", async function() {

        const doctorSelect = document.getElementById("doctor");

        if (!doctorSelect) return;

        const doctor = doctorSelect.options[doctorSelect.selectedIndex].text;
        const doctorId = doctorSelect.value;

        const date = document.getElementById("date").value;
        const time = document.getElementById("time").value;
        const appointmentType = document.getElementById("appointment-type").value;
        const fullname = document.getElementById("fullname").value.trim();
        const phone = document.getElementById("phone").value.trim();
        const reason = document.getElementById("reason").value.trim();

        if (
            !doctorId ||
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

        const formData = new FormData();

        formData.append("doctor_id", doctorId);
        formData.append("doctor_name", doctor);
        formData.append("date", date);
        formData.append("time", time);
        formData.append("appointment_type", appointmentType);
        formData.append("fullname", fullname);
        formData.append("phone", phone);
        formData.append("reason", reason);

        try {

            const response = await fetch("book_appointment.php", {
                method: "POST",
                body: formData
            });

            const result = await response.json();

            if (result.success) {

                alert(result.message);

                document.getElementById("date").value = "";
                document.getElementById("time").value = "";
                document.getElementById("appointment-type").selectedIndex = 0;
                document.getElementById("fullname").value = "";
                document.getElementById("phone").value = "";
                document.getElementById("reason").value = "";

            } else {

                alert(result.message);

            }

        } catch (error) {

            alert("Something went wrong while booking. Please try again.");

            console.error(error);

        }

    });

}





// ==========================================
// DISPLAY APPOINTMENTS
// ==========================================

if (appointmentList) {

    let allAppointments = [];
    let activeFilter = "upcoming";

    const filterButtons =
        document.querySelectorAll(".appointment-filter");


    // DISPLAY APPOINTMENTS BASED ON SELECTED FILTER

    function displayAppointments() {

        let filteredAppointments = allAppointments.filter(appointment => {

            const status = String(appointment.status || "").trim().toLowerCase();

            if (activeFilter === "upcoming") {
                return status === "pending" || status === "confirmed";
            }

            if (activeFilter === "cancelled") {
                return status === "cancelled";
            }

            if (activeFilter === "completed") {
                return status === "completed";
            }

        });


        if (filteredAppointments.length === 0) {

            appointmentList.innerHTML = `
                <div class="no-appointment">
                    <h2>No ${activeFilter.charAt(0).toUpperCase() + activeFilter.slice(1)} Appointments</h2>
                    <p>There are no appointments in this category.</p>
                </div>
            `;

            return;
        }


        appointmentList.innerHTML = filteredAppointments.map((appointment, index) => `

            <div class="appointment-card">

                <h2>Appointment ${index + 1}</h2>

                <p><strong>Doctor:</strong> ${appointment.doctor_name}</p>

                <p><strong>Date:</strong> ${
                    new Date(appointment.appointment_date + "T00:00:00").toLocaleDateString("en-GB", {
                        day: "numeric",
                        month: "long",
                        year: "numeric"
                    })
                }</p>

                <p><strong>Time:</strong> ${
                    new Date(`1970-01-01T${appointment.appointment_time}`).toLocaleTimeString("en-US", {
                        hour: "numeric",
                        minute: "2-digit"
                    })
                }</p>

                <p><strong>Appointment Type:</strong> ${appointment.appointment_type}</p>

                <p><strong>Patient:</strong> ${appointment.fullname}</p>

                <p><strong>Phone:</strong> ${appointment.phone}</p>

                <p><strong>Reason:</strong> ${appointment.reason}</p>

                <div class="appointment-status">
                    <span>✓</span> Appointment Status
                    <strong>${appointment.status}</strong>
                </div>

                ${
                    appointment.status.toLowerCase() === "pending" ||
                    appointment.status.toLowerCase() === "confirmed"
                    ? `<button class="cancel-appointment" data-id="${appointment.id}">
                        Cancel Appointment
                       </button>`
                    : ""
                }

            </div>

        `).join("");


        // CANCEL APPOINTMENT

        const cancelButtons =
            document.querySelectorAll(".cancel-appointment");

        cancelButtons.forEach(button => {

            button.addEventListener("click", async function() {

                const appointmentId = this.getAttribute("data-id");

                const confirmCancel = confirm(
                    "Are you sure you want to cancel this appointment?"
                );

                if (!confirmCancel) return;

                const formData = new FormData();

                formData.append("appointment_id", appointmentId);

                try {

                    const response = await fetch("cancel_appointment.php", {
                        method: "POST",
                        body: formData
                    });

                    const result = await response.json();

                    alert(result.message);

                    if (result.success) {
                        loadAppointments();
                    }

                } catch (error) {

                    alert("Unable to cancel appointment. Please try again.");
                    console.error(error);

                }

            });

        });

    }


    // FILTER BUTTON EVENTS

    filterButtons.forEach(button => {

        button.addEventListener("click", function() {

            activeFilter = this.getAttribute("data-filter");

            filterButtons.forEach(filterButton => {
                filterButton.classList.remove("active");
            });

            this.classList.add("active");

            displayAppointments();

        });

    });


    // LOAD APPOINTMENTS FROM DATABASE

    async function loadAppointments() {

        try {

            const response = await fetch("get_appointments.php");
            const result = await response.json();

            if (!result.success) {

                appointmentList.innerHTML = `
                    <div class="no-appointment">
                        <h2>Unable to Load Appointments</h2>
                        <p>${result.message}</p>
                    </div>
                `;

                return;
            }

            allAppointments = result.appointments;

            console.log("Appointments received:", allAppointments);

            displayAppointments();

        } catch (error) {

            appointmentList.innerHTML = `
                <div class="no-appointment">
                    <h2>Unable to Load Appointments</h2>
                    <p>Please check your connection and try again.</p>
                </div>
            `;

            console.error(error);

        }

    }

    loadAppointments();

}





 // ==========================================
// DASHBOARD APPOINTMENT COUNT
// ==========================================

const appointmentCount =
    document.getElementById("appointmentCount");

if (appointmentCount) {

    fetch("get_appointments.php")
        .then(response => response.json())
        .then(data => {

            if (data.success) {
                appointmentCount.textContent =
                    data.appointments.length;
            } else {
                appointmentCount.textContent = "0";
            }

        })
        .catch(error => {

            console.error("Appointment count error:", error);
            appointmentCount.textContent = "—";

        });

}


// ==========================================
// DASHBOARD MEDICATION COUNT
// ==========================================

const medicationCount =
    document.getElementById("medicationCount");

if (medicationCount) {

    fetch("get_medications.php")
        .then(response => response.json())
        .then(data => {

            if (data.success) {
                medicationCount.textContent =
                    data.medications.length;
            } else {
                medicationCount.textContent = "0";
            }

        })
        .catch(error => {

            console.error("Medication count error:", error);
            medicationCount.textContent = "—";

        });

}


// ==========================================
// NEXT MEDICATION
// ==========================================

const nextMedication =
    document.getElementById("nextMedication");

if (nextMedication) {

    fetch("get_medications.php")
        .then(response => response.json())
        .then(data => {

            if (!data.success || data.medications.length === 0) {

                nextMedication.textContent =
                    "No medication reminder set.";

                return;

            }

            const sortedMedications =
                [...data.medications].sort((a, b) => {

                    return a.medication_time.localeCompare(
                        b.medication_time
                    );

                });

            const medication = sortedMedications[0];

            const [hour, minute] =
                medication.medication_time.slice(0, 5).split(":");

            const date = new Date();

            date.setHours(
                Number(hour),
                Number(minute),
                0,
                0
            );

            const formattedMedicationTime =
                date.toLocaleTimeString("en-US", {
                    hour: "numeric",
                    minute: "2-digit"
                });

            const strong = document.createElement("strong");

            strong.textContent = medication.medicine_name;

            nextMedication.replaceChildren(
                strong,
                document.createElement("br"),
                document.createTextNode(
                    `${medication.dosage} • ${formattedMedicationTime}`
                )
            );

        })
        .catch(error => {

            console.error("Next medication error:", error);

            nextMedication.textContent =
                "Unable to load medication reminder.";

        });

}



// ==========================================
// PATIENT PROFILE
// ==========================================

const editProfile =
    document.getElementById("editProfile");

const editProfileForm =
    document.getElementById("editProfileForm");

const saveProfile =
    document.getElementById("saveProfile");

let patientProfile = {};


// LOAD PATIENT PROFILE FROM MYSQL

function loadPatientProfile() {

    fetch("session_data.php")

        .then(response => {

            if (!response.ok) {
                throw new Error("Unable to load patient profile.");
            }

            return response.json();

        })

        .then(data => {

            if (!data.full_name) {
                throw new Error("Patient information was not returned.");
            }

            patientProfile = data;

            const profileName = document.getElementById("profileName");
            const profileEmail = document.getElementById("profileEmail");
            const profilePhone = document.getElementById("profilePhone");
            const patientName = document.getElementById("patientName");

            if (profileName) {
                profileName.textContent = data.full_name;
            }

            if (profileEmail) {
                profileEmail.textContent = data.email;
            }

            if (profilePhone) {
                profilePhone.textContent = data.phone;
            }

            if (patientName) {

                patientName.textContent =
                    data.full_name.toLowerCase().replace(/\b\w/g, letter =>
                        letter.toUpperCase()
                    );

            }

        })

        .catch(error => {

            console.error("Patient profile error:", error);

        });

}


// OPEN EDIT PROFILE FORM

if (editProfile && editProfileForm) {

    editProfile.addEventListener("click", function() {

        editProfileForm.style.display = "block";

        document.getElementById("editName").value =
            patientProfile.full_name || "";

        document.getElementById("editEmail").value =
            patientProfile.email || "";

        document.getElementById("editPhone").value =
            patientProfile.phone || "";

    });

}


// UPDATE PATIENT PROFILE

if (saveProfile) {

    saveProfile.addEventListener("click", function(event) {

        event.preventDefault();

        const formData = new FormData();

        formData.append(
            "name",
            document.getElementById("editName").value.trim()
        );

        formData.append(
            "email",
            document.getElementById("editEmail").value.trim()
        );

        formData.append(
            "phone",
            document.getElementById("editPhone").value.trim()
        );

        fetch("update_profile.php", {
            method: "POST",
            body: formData
        })

        .then(async response => {

            const result = await response.text();

            let data;

            try {

                data = JSON.parse(result);

            } catch (error) {

                console.error("Server response:", result);

                throw new Error("The server returned an invalid response.");

            }

            if (!response.ok) {
                throw new Error(data.message || "Profile update failed.");
            }

            return data;

        })

        .then(data => {

            alert(data.message);

            if (data.success) {

                loadPatientProfile();

                editProfileForm.style.display = "none";

            }

        })

        .catch(error => {

            console.error("Profile update error:", error);

            alert(error.message);

        });

    });

}


// LOAD PROFILE WHEN DASHBOARD OPENS

if (document.getElementById("patientName")) {

    loadPatientProfile();

}



 // ==========================================
// NEXT APPOINTMENT - DATABASE VERSION
// ==========================================

const nextAppointment =
    document.getElementById("nextAppointment");

if (nextAppointment) {

    fetch("get_appointments.php")
        .then(response => response.json())
        .then(data => {

            if (!data.success || !data.appointments) {

                nextAppointment.textContent =
                    "Unable to load appointment.";

                return;

            }

            const now = new Date();

            const upcoming = data.appointments

                .filter(appointment => {

                    const appointmentDate = new Date(
                        `${appointment.appointment_date}T${appointment.appointment_time}`
                    );

                    const status =
                        appointment.status.toLowerCase();

                    return (
                        appointmentDate >= now &&
                        (status === "pending" || status === "confirmed")
                    );

                })

                .sort((a, b) => {

                    return new Date(
                        `${a.appointment_date}T${a.appointment_time}`
                    ) - new Date(
                        `${b.appointment_date}T${b.appointment_time}`
                    );

                });


            if (upcoming.length === 0) {

                nextAppointment.textContent =
                    "No upcoming appointment.";

                return;

            }

            const appointment = upcoming[0];

            const appointmentDate = new Date(
                `${appointment.appointment_date}T${appointment.appointment_time}`
            );

            const formattedDate =
                appointmentDate.toLocaleDateString("en-GB", {
                    day: "numeric",
                    month: "long",
                    year: "numeric"
                });

            const formattedTime =
                appointmentDate.toLocaleTimeString("en-US", {
                    hour: "numeric",
                    minute: "2-digit"
                });

            const doctorName = document.createElement("strong");

            doctorName.textContent = appointment.doctor_name;

            nextAppointment.replaceChildren(
                doctorName,
                document.createElement("br"),
                document.createTextNode(
                    `${formattedDate} at ${formattedTime}`
                )
            );

        })

        .catch(error => {

            console.error("Next appointment error:", error);

            nextAppointment.textContent =
                "Unable to load appointment.";

        });

}



// ==========================================
// MEDICATION MANAGEMENT - DATABASE VERSION
// ==========================================

const addMedication = document.getElementById("addMedication");
const medicationList = document.getElementById("medicationList");

let currentMedications = [];


// ==========================================
// HELPER: FORMAT MEDICATION TIME
// ==========================================

function formatMedicationTime(time) {

    const [hour, minute] = time.slice(0, 5).split(":");

    const date = new Date();
    date.setHours(Number(hour), Number(minute), 0, 0);

    return date.toLocaleTimeString("en-US", {
        hour: "numeric",
        minute: "2-digit"
    });

}


// ==========================================
// HELPER: ESCAPE HTML
// ==========================================

function escapeMedicationHTML(value) {

    return String(value).replace(/[&<>"']/g, function(character) {

        const entities = {
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#039;"
        };

        return entities[character];

    });

}


// ==========================================
// DISPLAY MEDICATIONS FROM DATABASE
// ==========================================

async function loadMedications() {

    if (!medicationList) return;

    try {

        const response = await fetch("get_medications.php");
        const data = await response.json();

        if (!data.success) {

            medicationList.innerHTML = `
                <div class="no-medication">
                    <h3>Unable to Load Medications</h3>
                    <p>${escapeMedicationHTML(data.message || "Please try again.")}</p>
                </div>
            `;

            return;

        }

        currentMedications = data.medications || [];

        if (currentMedications.length === 0) {

            medicationList.innerHTML = `
                <div class="no-medication">
                    <h3>No Medications Added</h3>
                    <p>Your medication reminders will appear here.</p>
                </div>
            `;

            return;

        }

        medicationList.innerHTML = currentMedications.map(medication => `

            <div class="medication-card">

                <div class="medication-card-header">
                    <h3>${escapeMedicationHTML(medication.medicine_name)}</h3>
                    <span class="reminder-active">Reminder Set</span>
                </div>

                <p>
                    <strong>Dosage:</strong>
                    ${escapeMedicationHTML(medication.dosage)}
                </p>

                <p>
                    <strong>Time:</strong>
                    ${formatMedicationTime(medication.medication_time)}
                </p>

                <p>
                    <strong>Frequency:</strong>
                    ${escapeMedicationHTML(
                        medication.frequency
                            .replace("once-daily", "Once daily")
                            .replace("twice-daily", "Twice daily")
                            .replace("three-times-daily", "Three times daily")
                    )}
                </p>

                <button class="delete-medication"
                    data-id="${Number(medication.id)}">
                    Remove Medication
                </button>

            </div>

        `).join("");

    } catch (error) {

        console.error("Medication loading error:", error);

        medicationList.innerHTML = `
            <div class="no-medication">
                <h3>Connection Error</h3>
                <p>Unable to connect to the server. Please try again.</p>
            </div>
        `;

    }

}


// ==========================================
// ADD MEDICATION TO DATABASE
// ==========================================

if (addMedication) {

    addMedication.addEventListener("click", async function() {

        const medicineName =
            document.getElementById("medicine-name").value.trim();

        const dosage =
            document.getElementById("dosage").value.trim();

        const medicationTime =
            document.getElementById("medication-time").value;

        const frequency =
            document.getElementById("frequency").value;

        if (!medicineName || !dosage || !medicationTime || !frequency) {

            alert("Please fill in all medication details.");
            return;

        }

        const formData = new FormData();

        formData.append("medicine_name", medicineName);
        formData.append("dosage", dosage);
        formData.append("medication_time", medicationTime);
        formData.append("frequency", frequency);

        addMedication.disabled = true;

        try {

            const response = await fetch("add_medication.php", {
                method: "POST",
                body: formData
            });

            const data = await response.json();

            alert(data.message);

            if (data.success) {

                document.getElementById("medicine-name").value = "";
                document.getElementById("dosage").value = "";
                document.getElementById("medication-time").value = "";
                document.getElementById("frequency").selectedIndex = 0;

                await loadMedications();

            }

        } catch (error) {

            console.error("Medication saving error:", error);
            alert("Unable to save medication. Please try again.");

        } finally {

            addMedication.disabled = false;

        }

    });

}


// ==========================================
// REMOVE MEDICATION FROM DATABASE
// ==========================================

if (medicationList) {

    medicationList.addEventListener("click", async function(event) {

        const deleteButton = event.target.closest(".delete-medication");

        if (!deleteButton) return;

        const medicationId = deleteButton.getAttribute("data-id");

        const confirmDelete = confirm(
            "Are you sure you want to remove this medication?"
        );

        if (!confirmDelete) return;

        const formData = new FormData();

        formData.append("medication_id", medicationId);

        deleteButton.disabled = true;

        try {

            const response = await fetch("delete_medication.php", {
                method: "POST",
                body: formData
            });

            const data = await response.json();

            alert(data.message);

            if (data.success) {

                await loadMedications();

            }

        } catch (error) {

            console.error("Medication deletion error:", error);
            alert("Unable to remove medication. Please try again.");

        } finally {

            deleteButton.disabled = false;

        }

    });

}


// ==========================================
// MEDICATION REMINDER CHECK
// ==========================================

if (medicationList) {

    let remindedMedications = {};

    try {

        remindedMedications =
            JSON.parse(localStorage.getItem("remindedMedications")) || {};

    } catch (error) {

        remindedMedications = {};

    }

    setInterval(function() {

        const now = new Date();

        const currentHour =
            String(now.getHours()).padStart(2, "0");

        const currentMinute =
            String(now.getMinutes()).padStart(2, "0");

        const currentTime = `${currentHour}:${currentMinute}`;

        const todayKey = [
            now.getFullYear(),
            String(now.getMonth() + 1).padStart(2, "0"),
            String(now.getDate()).padStart(2, "0")
        ].join("-");

        currentMedications.forEach(medication => {

            const medicationTime =
                medication.medication_time.slice(0, 5);

            const reminderKey =
                `${todayKey}-${medication.id}-${medicationTime}`;

            if (
                medicationTime === currentTime &&
                !remindedMedications[reminderKey]
            ) {

                alert(
                    `Medication Reminder: Take ${medication.medicine_name} (${medication.dosage}).`
                );

                remindedMedications[reminderKey] = true;

                localStorage.setItem(
                    "remindedMedications",
                    JSON.stringify(remindedMedications)
                );

            }

        });

    }, 5000);

}


// ==========================================
// INITIALIZE MEDICATION PAGE
// ==========================================

if (medicationList) {

    loadMedications();

}
