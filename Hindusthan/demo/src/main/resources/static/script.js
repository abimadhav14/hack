document.addEventListener("DOMContentLoaded", () => {
    setCurrentDate();
    startCamera();
    startIdCardCamera();
});

// AUTO DATE
function setCurrentDate() {
    const today = new Date();
    document.getElementById("currentDate").value =
        today.toLocaleDateString("en-IN", {
            year: "numeric",
            month: "long",
            day: "numeric"
        });
}

// CAMERA FOR PHOTO (Front Camera)
const video = document.getElementById("video");
const photoCanvas = document.getElementById("photoCanvas");
const photoCtx = photoCanvas.getContext("2d");

function startCamera() {
    const constraints = { video: { facingMode: "user" } }; // Front camera for photo
    navigator.mediaDevices.getUserMedia(constraints)
        .then(stream => {
            video.srcObject = stream;
            video.addEventListener('canplay', () => {
                video.play(); // Ensure video plays
            });
        })
        .catch(err => {
            console.error("Error accessing front camera for photo:", err);
            alert("Error accessing front camera for photo: " + err.message + ". Ensure permissions are granted and you're on HTTPS/localhost. Trying default camera...");
            // Fallback to default camera
            navigator.mediaDevices.getUserMedia({ video: true })
                .then(stream => {
                    video.srcObject = stream;
                    video.addEventListener('canplay', () => {
                        video.play();
                    });
                })
                .catch(() => alert("Camera access failed. Check permissions."));
        });
}

function capturePhoto() {
    if (video.readyState >= 2 && video.videoWidth > 0) { // Ensure video is ready and has dimensions
        photoCtx.drawImage(video, 0, 0, photoCanvas.width, photoCanvas.height);
    } else {
        alert("Video not ready. Please wait for the camera to load or click to start.");
    }
}

// ID CARD SCANNER FOR ATTENDANCE (Back Camera)
const idCardVideo = document.getElementById("idCardVideo");
const idCardCanvas = document.getElementById("idCardCanvas");
const idCardCtx = idCardCanvas.getContext("2d");

function startIdCardCamera() {
    const constraints = { video: { facingMode: "environment" } }; // Back camera for ID card
    navigator.mediaDevices.getUserMedia(constraints)
        .then(stream => {
            idCardVideo.srcObject = stream;
            idCardVideo.addEventListener('canplay', () => {
                idCardVideo.play(); // Ensure video plays
            });
        })
        .catch(err => {
            console.error("Error accessing back camera for ID card:", err);
            alert("Error accessing back camera for ID card: " + err.message + ". Ensure permissions are granted and you're on HTTPS/localhost. Trying default camera...");
            // Fallback to default camera
            navigator.mediaDevices.getUserMedia({ video: true })
                .then(stream => {
                    idCardVideo.srcObject = stream;
                    idCardVideo.addEventListener('canplay', () => {
                        idCardVideo.play();
                    });
                })
                .catch(() => alert("Camera access failed. Check permissions."));
        });
}

function captureIdCard() {
    if (idCardVideo.readyState >= 2 && idCardVideo.videoWidth > 0) { // Ensure video is ready and has dimensions
        idCardCtx.drawImage(idCardVideo, 0, 0, idCardCanvas.width, idCardCanvas.height);
    } else {
        alert("Video not ready. Please wait for the camera to load or click to start.");
    }
}

// SUBMIT ATTENDANCE
function addAttendance() {
    const roll = document.getElementById("rollNumber").value.trim();
    const name = document.getElementById("studentName").value.trim();
    const namePattern = /^[A-Za-z\s\-]+$/; // Only alphabets, spaces, hyphens

    if (!roll || !name) {
        alert("Please fill all details.");
        return;
    }
    if (!namePattern.test(name)) {
        alert("Student name must contain only letters, spaces, and hyphens.");
        return;
    }

    const formData = new FormData();
    formData.append("rollNumber", roll);
    formData.append("studentName", name);
    formData.append("status", document.getElementById("status").value);
    formData.append("faceImage", photoCanvas.toDataURL("image/png"));
    formData.append("idCardImage", idCardCanvas.toDataURL("image/png"));

    fetch("http://localhost:8080/api/attendance", {
        method: "POST",
        body: formData
    })
    .then(res => res.json())
    .then(() => {
        alert("Attendance Saved ✅");
        location.reload(); // Refresh the entire page to reset everything and show a fresh form
    })
    .catch(() => alert("Error saving attendance. Please try again."));
}

// VIEW ATTENDANCE (Password protected)
function viewAttendance() {
    const password = prompt("Enter password to view attendance:");
    if (password === "1234") {
        document.getElementById("mainPage").style.display = "none";
        document.getElementById("attendancePage").style.display = "block";
        loadAttendance(); // Load the list only when viewing
    } else {
        alert("Incorrect password!");
    }
}

// ADD STUDENT (Password protected)
function addStudent() {
    const password = prompt("Enter password to add student:");
    if (password === "5678") {
        document.getElementById("attendancePage").style.display = "none";
        document.getElementById("addStudentPage").style.display = "block";
        setStudentDate();
        startStudentPhotoCamera();
        startStudentIdCardCamera();
    } else {
        alert("Incorrect password!");
    }
}

// BACK TO MAIN PAGE
function backToMain() {
    document.getElementById("attendancePage").style.display = "none";
    document.getElementById("mainPage").style.display = "block";
}

// BACK TO ATTENDANCE PAGE
function backToAttendance() {
    document.getElementById("addStudentPage").style.display = "none";
    document.getElementById("attendancePage").style.display = "block";
}

// SET STUDENT DATE
function setStudentDate() {
    const today = new Date();
    document.getElementById("studentDate").value =
        today.toLocaleDateString("en-IN", {
            year: "numeric",
            month: "long",
            day: "numeric"
        });
}

// STUDENT PHOTO CAMERA (Front Camera)
const studentPhotoVideo = document.getElementById("studentPhotoVideo");
const studentPhotoCanvas = document.getElementById("studentPhotoCanvas");
const studentPhotoCtx = studentPhotoCanvas.getContext("2d");

function startStudentPhotoCamera() {
    const constraints = { video: { facingMode: "user" } }; // Front camera for photo
    navigator.mediaDevices.getUserMedia(constraints)
        .then(stream => {
            studentPhotoVideo.srcObject = stream;
            studentPhotoVideo.addEventListener('canplay', () => {
                studentPhotoVideo.play(); // Ensure video plays
            });
        })
        .catch(err => {
            console.error("Error accessing front camera for student photo:", err);
            alert("Error accessing front camera for student photo: " + err.message + ". Ensure permissions are granted and you're on HTTPS/localhost. Trying default camera...");
            // Fallback to default camera
            navigator.mediaDevices.getUserMedia({ video: true })
                .then(stream => {
                    studentPhotoVideo.srcObject = stream;
                    studentPhotoVideo.addEventListener('canplay', () => {
                        studentPhotoVideo.play();
                    });
                })
                .catch(() => alert("Camera access failed. Check permissions."));
        });
}

function captureStudentPhoto() {
    if (studentPhotoVideo.readyState >= 2 && studentPhotoVideo.videoWidth > 0) { // Ensure video is ready and has dimensions
        studentPhotoCtx.drawImage(studentPhotoVideo, 0, 0, studentPhotoCanvas.width, studentPhotoCanvas.height);
    } else {
        alert("Video not ready. Please wait for the camera to load or click to start.");
    }
}

// STUDENT ID CARD CAMERA (Back Camera)
const studentIdCardVideo = document.getElementById("studentIdCardVideo");
const studentIdCardCanvas = document.getElementById("studentIdCardCanvas");
const studentIdCardCtx = studentIdCardCanvas.getContext("2d");

function startStudentIdCardCamera() {
    const constraints = { video: { facingMode: "environment" } }; // Back camera for ID card
    navigator.mediaDevices.getUserMedia(constraints)
        .then(stream => {
            studentIdCardVideo.srcObject = stream;
            studentIdCardVideo.addEventListener('canplay', () => {
                studentIdCardVideo.play(); // Ensure video plays
            });
        })
        .catch(err => {
            console.error("Error accessing back camera for student ID card:", err);
            alert("Error accessing back camera for student ID card: " + err.message + ". Ensure permissions are granted and you're on HTTPS/localhost. Trying default camera...");
            // Fallback to default camera
            navigator.mediaDevices.getUserMedia({ video: true })
                .then(stream => {
                    studentIdCardVideo.srcObject = stream;
                    studentIdCardVideo.addEventListener('canplay', () => {
                        studentIdCardVideo.play();
                    });
                })
                .catch(() => alert("Camera access failed. Check permissions."));
        });
}

function captureStudentIdCard() {
    if (studentIdCardVideo.readyState >= 2 && studentIdCardVideo.videoWidth > 0) { // Ensure video is ready and has dimensions
        studentIdCardCtx.drawImage(studentIdCardVideo, 0, 0, studentIdCardCanvas.width, studentIdCardCanvas.height);
    } else {
        alert("Video not ready. Please wait for the camera to load or click to start.");
    }
}

// SUBMIT STUDENT
function submitStudent() {
    const roll = document.getElementById("newRollNumber").value.trim();
    const name = document.getElementById("newStudentName").value.trim();
    const namePattern = /^[A-Za-z\s\-]+$/; // Only alphabets, spaces, hyphens

    if (!roll || !name) {
        alert("Please fill all details.");
        return;
    }
    if (!namePattern.test(name)) {
        alert("Student name must contain only letters, spaces, and hyphens.");
        return;
    }

    const formData = new FormData();
    formData.append("rollNumber", roll);
    formData.append("studentName", name);
    formData.append("faceImage", studentPhotoCanvas.toDataURL("image/png"));
    formData.append("idCardImage", studentIdCardCanvas.toDataURL("image/png"));

    fetch("http://localhost:8080/api/students", {
        method: "POST",
        body: formData
    })
    .then(res => res.json())
    .then(() => {
        alert("Student Added ✅");
        document.getElementById("addStudentPage").style.display = "none";
        document.getElementById("attendancePage").style.display = "block";
    })
    .catch(() => alert("Error adding student. Please try again."));
}

// LOAD ATTENDANCE LIST
function loadAttendance() {
    fetch("http://localhost:8080/api/attendance")
    .then(res => res.json())
    .then(data => {
        const container = document.getElementById("attendanceContainer");
        container.innerHTML = ""; // Clear previous content

        const filterDate = document.getElementById("filterDate").value;
        let filteredData = data;

        // If a date is selected, convert to dd-MM-yyyy and filter
        if (filterDate) {
            const [year, month, day] = filterDate.split('-');
            const filterDateFormatted = `${day}-${month}-${year}`; // e.g., "01-01-2023"
            filteredData = data.filter(a => {
                const dateFromTime = a.time.split(' ')[0]; // Extract date part from "dd-MM-yyyy HH:mm:ss"
                return dateFromTime === filterDateFormatted;
            });
        }

        // Group filtered data by date (extracted from time)
        const groupedByDate = {};
        filteredData.forEach(a => {
            const date = a.time.split(' ')[0]; // "dd-MM-yyyy"
            if (!groupedByDate[date]) {
                groupedByDate[date] = [];
            }
            groupedByDate[date].push(a);
        });

        // Get current date in dd-MM-yyyy format
        const today = new Date().toLocaleDateString("en-GB").replace(/\//g, '-'); // e.g., "01-01-2023"

        // Sort dates: current date first, then others in descending order
        const sortedDates = Object.keys(groupedByDate).sort((a, b) => {
            if (a === today) return -1;
            if (b === today) return 1;
            return new Date(b.split('-').reverse().join('-')) - new Date(a.split('-').reverse().join('-')); // Convert to YYYY-MM-DD for comparison
        });

        // Generate HTML for each date (separate box)
        sortedDates.forEach(date => {
            const dateSection = document.createElement("div");
            dateSection.className = "date-section";

            const dateHeader = document.createElement("div");
            dateHeader.className = "date-header";
            dateHeader.textContent = `📅 ${date}`;
            dateSection.appendChild(dateHeader);

            // Merged list (present and absent combined, sorted by time)
            const studentsHeader = document.createElement("div");
            studentsHeader.className = "sub-header";
            studentsHeader.textContent = "👥 Students";
            dateSection.appendChild(studentsHeader);

            const studentsList = document.createElement("ul");
            if (groupedByDate[date].length > 0) {
                // Sort by time (full time string)
                groupedByDate[date].sort((a, b) => a.time.localeCompare(b.time));
                groupedByDate[date].forEach(a => {
                    const li = document.createElement("li");
                    li.className = a.status === "Present" ? "present" : "absent";
                    li.textContent = `${a.rollNumber} | ${a.studentName} | ${a.time.split(' ')[1]} | ${a.status}`; // Show time part only
                    studentsList.appendChild(li);
                });
            } else {
                const li = document.createElement("li");
                li.className = "no-records";
                li.textContent = "No records";
                studentsList.appendChild(li);
            }
            dateSection.appendChild(studentsList);

            container.appendChild(dateSection);
        });

        // If no data after filtering, show a message
        if (sortedDates.length === 0) {
            container.innerHTML = "<p>No attendance records found for the selected date.</p>";
        }
    })
    .catch(() => alert("Error loading attendance data."));
}