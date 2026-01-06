let courses = [];
let progress = {};

function addLesson() {
    const courseName = document.getElementById("course-name").value.trim();
    const lessonName = document.getElementById("lesson-name").value.trim();

    if (!courseName || !lessonName) {
        alert("Please enter both course and lesson name.");
        return;
    }

    if (!courses.includes(courseName)) {
        courses.push(courseName);
        progress[courseName] = [];
    }

    progress[courseName].push({ lesson: lessonName, completed: false });
    updateCourseList();
}

function updateCourseList() {
    const ul = document.getElementById("course-list");
    ul.innerHTML = "";
    for (let course of courses) {
        const li = document.createElement("li");
        li.textContent = `${course}: ${progress[course].map(l => l.lesson).join(", ")}`;
        ul.appendChild(li);
    }
}

function uploadVideo() {
    const fileInput = document.getElementById("video-file");
    const status = document.getElementById("upload-status");
    if (fileInput.files.length === 0) {
        status.textContent = "No file selected!";
        status.style.color = "red";
        return;
    }
    status.textContent = `Uploaded: ${fileInput.files[0].name}`;
    status.style.color = "green";
}

function showProgress() {
    const ul = document.getElementById("progress-list");
    ul.innerHTML = "";
    for (let course in progress) {
        for (let lesson of progress[course]) {
            const li = document.createElement("li");
            li.textContent = `${course} - ${lesson.lesson}: ${lesson.completed ? "Completed" : "Not Completed"}`;
            ul.appendChild(li);
        }
    }
}

function checkQuiz() {
    const options = document.getElementsByName("q1");
    let selected = null;
    for (let option of options) {
        if (option.checked) selected = option.value;
    }

    const result = document.getElementById("quiz-result");
    if (selected === "2") {
        result.textContent = "Correct! HTML is a Markup Language.";
        result.style.color = "green";
    } else {
        result.textContent = "Incorrect. Try again!";
        result.style.color = "red";
    }
}

function generateCertificate() {
    const cert = document.getElementById("certificate");
    cert.textContent = `🎉 Congratulations! You have completed the LMS course. 🎉`;
}
