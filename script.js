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
    const vehicleYear = document.getElementById("vehicleYear").value;
    const vehicleMileage = document.getElementById("vehicleMileage").value;
    const vehicleMake = document.getElementById("vehicleMake").value;
    const vehicleModel = document.getElementById("vehicleModel").value;

    let estimate = 0;
    let repairTime = "";
    let recommendation ="";
    let repairLevel = "";

    switch (selectedService) {
        case "oil-change":
            estimate = 60;
            repairTime = "30-45 minutes";
            recommendation = "Recommended about every 5,000 miles, depending on the vehicle and oil type";
            repairLevel ="🟢 Budget Service";
            break;
        case "brake-repair":
            estimate = 150;
            repairTime ="1.5-2 hours";
            recommendation =" Brake inspection are recommended every 10,000-15,000 miles or if you notice squeaking, grinding, or reduced stopping"
            repairLevel ="🟡 Standard Repair";
            break;
        case "engine-diagnostics":
            estimate = 100;
            break;
        case "battery-replacement":
            estimate = 180;
            break;
        case "tire-rotation":
            estimate = 35;
            break;
        case "tire-replacement":
            estimate = 550;
            break;
        case "wheel-alignment":
            estimate = 110;
            break;
        case "suspension-repair":
            estimate = 450;
            break;
        case "transmission-service":
            estimate = 250;
            break;
        case "air-conditioning-repair":
            estimate = 200;
            break;
        case "check-engine-light":
            estimate = 95;
            break;
        case "scheduled-maintenance":
            estimate = 125;
            break;
        case "other":
            estimateResult.innerHTML = "Please call for a custom estimate.";
            return;
        default:
            estimateResult.innerHTML = "Please select a service.";
            return;
    }

 estimateResult.innerHTML = `
    <h3>Estimate Results</h3>

    <strong>Estimated Cost:</strong> $${estimate.toFixed(2)}<br><br>

    <strong>Estimated Repair Time:</strong><br>
    <strong> Reapir Level: </strong><br>
    ${repairTime}<br><br>

    <strong>Recommendation:</strong><br>
    ${recommendation}<br><br>

    <strong>Vehicle:</strong><br>
    ${vehicleYear || "Year"} ${vehicleMake || "Make"} ${vehicleModel || "Model"}<br><br>

    <strong>Mileage:</strong><br>
    ${vehicleMileage ? Number(vehicleMileage).toLocaleString() : "Not entered"} miles<br><br>

    <small>
        *Starting price only. Final cost may vary depending on your vehicle and
        any additional parts or labor required.*
    </small>
    const hamburgerBtn = document.getElementById("hamburgerBtn");
    const navLinks = document.querySelector(".nav-links");

    hamburgerBtn.addEventListener("click", function () {
    navLinks.classList.toggle("open");
});
`;
});
};