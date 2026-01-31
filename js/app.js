
const incidentDate = document.getElementById("incident-date");
if (incidentDate) {
    incidentDate.value = new Date().toISOString().split("T")[0];
}

const textarea = document.querySelector("textarea");

if (textarea) {
    const counter = document.createElement("p");
    counter.innerText = "0 / 500 characters";
    counter.style.fontSize = "14px";
    counter.style.marginBottom = "10px";
    textarea.after(counter);

    textarea.addEventListener("input", () => {
        counter.innerText = textarea.value.length + " / 500 characters";
    });
}

const reportForm = document.getElementById("report-form");

if (reportForm) {
    reportForm.addEventListener("submit", function (e) {
        e.preventDefault();

        const name = reportForm.querySelector("input[type='text']").value;
        const email = reportForm.querySelector("input[type='email']").value;
        const mobile = reportForm.querySelectorAll("input[type='text']")[1].value;

        if (name === "") {
            alert("Please enter your name");
            return;
        }

        if (!email.includes("@")) {
            alert("Please enter a valid email");
            return;
        }

        if (mobile.length !== 10) {
            alert("Mobile number must be 10 digits");
            return;
        }

        showMessage("Report submitted successfully (UI only)");
        reportForm.reset();
    });
}

const incidentType = document.querySelector("select");

if (incidentType) {
    incidentType.addEventListener("change", () => {
        if (incidentType.value === "cyber") {
            alert("For cyber crime, please attach screenshots if available");
        }
    });
}

const searchForm = document.getElementById("search-form");

if (searchForm) {
    searchForm.addEventListener("submit", function (e) {
        e.preventDefault();
        alert("Searching case... (Backend not connected)");
    });
}

const statusForm = document.getElementById("change-status-form");

if (statusForm) {
    statusForm.addEventListener("submit", function (e) {
        e.preventDefault();
        alert("Case status updated successfully (UI Prototype)");
    });
}

function showMessage(message) {
    const msg = document.createElement("div");
    msg.innerText = message;
    msg.style.background = "green";
    msg.style.color = "white";
    msg.style.padding = "12px";
    msg.style.marginTop = "15px";
    msg.style.borderRadius = "6px";

    reportForm.appendChild(msg);

    setTimeout(() => {
        msg.remove();
    }, 3000);
}
