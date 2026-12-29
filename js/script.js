
/* =================================
   STUDENT FEEDBACK PORTAL
   Zapier Webhook Integration
================================= */

// Your Zapier Catch Hook URL
const ZAPIER_WEBHOOK_URL =
    "https://hooks.zapier.com/hooks/catch/30006207/4irutcp/";


const form = document.getElementById("feedbackForm");
const submitBtn = document.getElementById("submitBtn");
const statusMessage = document.getElementById("statusMessage");


form.addEventListener("submit", async function(event) {

    event.preventDefault();

    // Validate form
    if (!form.reportValidity()) {
        return;
    }

    // Collect student information
    const formData = new FormData(form);

    const studentData = {
        student_name: formData.get("student_name").trim(),
        email: formData.get("email").trim(),
        department: formData.get("department"),
        course: formData.get("course"),
        academic_year: formData.get("academic_year"),
        rating: formData.get("rating"),
        feedback: formData.get("feedback").trim(),
        submitted_at: new Date().toISOString()
    };

    // Loading state
    submitBtn.disabled = true;
    submitBtn.textContent = "Submitting...";

    statusMessage.textContent = "";
    statusMessage.className = "";

    try {

        // Send student details to Zapier
        await fetch(ZAPIER_WEBHOOK_URL, {
            method: "POST",
            mode: "no-cors",
            body: new URLSearchParams(studentData)
        });

        statusMessage.textContent =
            "Your feedback submission request has been sent successfully! Thank you.";

        statusMessage.className = "success";

        form.reset();

    } catch (error) {

        console.error("Webhook Error:", error);

        statusMessage.textContent =
            "Unable to submit your feedback. Please try again.";

        statusMessage.className = "error";

    } finally {

        submitBtn.disabled = false;
        submitBtn.innerHTML = 'Submit Feedback <span>→</span>';

    }

});
