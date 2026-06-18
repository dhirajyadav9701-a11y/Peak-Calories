
// Calorie Calculator

document.addEventListener("DOMContentLoaded", () => {
    const calculateBtn = document.getElementById("calculateBtn");

    calculateBtn.addEventListener("click", calculateCalories);
});

function calculateCalories() {
    // user input
    const age = parseInt(document.getElementById("age").value);
    const gender = document.getElementById("gender").value;
    const unit = document.getElementById("unit").value;

    let height = parseFloat(document.getElementById("height").value);
    let weight = parseFloat(document.getElementById("weight").value);

    const bodyFat = parseFloat(document.getElementById("bodyFat").value);
    const activity = parseFloat(document.getElementById("activity").value);

    const goal = document.getElementById("goal").value;
    const weeklyTarget = parseFloat(
        document.getElementById("weeklyTarget").value
    );

    // Requirement to calculate calories
    if (
        !age ||
        !height ||
        !weight ||
        age <= 0 ||
        height <= 0 ||
        weight <= 0
    ) {
        alert("Please fill all required fields correctly.");
        return;
    }

    // Convert CGS Unit to SI Unit
    if (unit === "imperial") {
        weight = weight * 0.453592; // lbs -> kg
        height = height * 2.54; // inches -> cm
    }

    let bmr;

    // if Body Fat % is available
    if (!isNaN(bodyFat) && bodyFat > 0 && bodyFat < 70) {
        const leanMass = weight * (1 - bodyFat / 100);

        bmr = 370 + (21.6 * leanMass);
    }

    else {
        if (gender === "male") {
            bmr =
                (10 * weight) +
                (6.25 * height) -
                (5 * age) +
                5;
        } else {
            bmr =
                (10 * weight) +
                (6.25 * height) -
                (5 * age) -
                161;
        }
    }

    
    // TDEE
    
    const maintenanceCalories = Math.round(bmr * activity);

    // 1kg fat ≈ 7700 calories
    const dailyAdjustment = Math.round(
        (weeklyTarget * 7700) / 7
    );

    const cutCalories =
        maintenanceCalories - dailyAdjustment;

    const bulkCalories =
        maintenanceCalories + dailyAdjustment;

   
    // Display Results
    
    document.getElementById(
        "maintenanceCalories"
    ).textContent = maintenanceCalories;

    document.getElementById(
        "cutCalories"
    ).textContent = Math.max(cutCalories, 1200);

    document.getElementById(
        "bulkCalories"
    ).textContent = bulkCalories;

    
    // Recommendation

    let recommendation = "";

    switch (goal) {
        case "maintain":
            recommendation =
                `To maintain your current weight, aim for approximately ${maintenanceCalories} calories per day. Focus on consistent training, quality sleep, hydration, and balanced nutrition.`;
            break;

        case "cut":
            recommendation =
                `For fat loss, consume approximately ${Math.max(
                    cutCalories,
                    1200
                )} calories per day. A moderate calorie deficit is generally more sustainable and helps preserve muscle mass.`;
            break;

        case "bulk":
            recommendation =
                `For muscle gain, consume approximately ${bulkCalories} calories per day. Combine your calorie surplus with progressive strength training and adequate protein intake.`;
            break;
    }

    // Extra recommendation
    if (weeklyTarget >= 0.75) {
        recommendation +=
            " Note: Your selected weekly target is aggressive. Monitor recovery, energy levels, and training performance carefully.";
    }

    document.getElementById(
        "recommendationText"
    ).textContent = recommendation;

    // Show Results
    const resultSection =
        document.getElementById("resultSection");

    resultSection.classList.remove("d-none");

    resultSection.scrollIntoView({
        behavior: "smooth",
        block: "start"
    });
}