window.onload = function () {
    document.getElementById("title").textContent =
        "Welcome to Slade's Auto Repair!";

    const appointmentButton = document.getElementById("appointmentBtn");
    const bookingSection = document.getElementById("booking");

    appointmentButton.addEventListener("click", function () {
        bookingSection.scrollIntoView({ behavior: "smooth" });

        bookingSection.style.border = "3px solid lime";
        bookingSection.style.boxShadow = "0 0 20px lime";

        setTimeout(function () {
            bookingSection.style.outline = "";
bookingSection.style.boxShadow = "";
        }, 2000);
    });
           const serviceEstimate = document.getElementById("serviceEstimate");
    const estimateResult = document.getElementById("estimateResult");

serviceEstimate.addEventListener("change", function () {
    const selectedService = serviceEstimate.value;
    console.log("Dropdown changed");
    console.log(selectedService);
    let estimate = 0;

    switch (selectedService) {
        case "oil-change":
            estimate = 60;
            break;
        case "brake-repair":
            estimate = 150;
            break;
        case "engine-diagnostics":
            estimate = 100;
            break;
    }
    estimateResult.textContent = `$${estimate.toFixed(2)}`;
});
};