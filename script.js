function className(val) {
    return document.querySelector(val)
}

// Selection of HTML Elements

var height = className('.height')
var weight = className('.weight')
var userName = className('input[type="text"]');
var form = className('.bmiform')
var result = className('#result-display')
var submitBtn = className('.submit-btn')
var clrStorageBtn = className('#clr-Storage')

// Selection for toggle button

var cmBtn = className('#cm-btn');
var feetBtn = className('#feet-btn');
var heightLabel = className('.input-height label');
var weightLabel = className('.input-weight label');

var isMetric = true;


cmBtn.addEventListener('click', function () {
    isMetric = true;
    heightLabel.textContent = "Height (cm)";
    height.placeholder = "Height (cm)";
    weightLabel.textContent = "Weight (kg)";
    weight.placeholder = "Weight (kg)";
    cmBtn.style.backgroundColor = "white";
    cmBtn.style.color = "#000";
    feetBtn.style.backgroundColor = "#222";
    feetBtn.style.color = "white";
    result.textContent = "Body Mass Index : __"
    result.style.backgroundColor = "white"
    form.reset()

});



feetBtn.addEventListener('click', function () {
    isMetric = false;
    heightLabel.textContent = "Height (inch)"
    height.placeholder = "Height (inch) ex. 60";
    weightLabel.textContent = "Weight (lbs)";
    weight.placeholder = "Weight (lbs)";
    feetBtn.style.backgroundColor = "#fff"; feetBtn.style.color = "#000";
    cmBtn.style.backgroundColor = "#222"; cmBtn.style.color = "#fff";
    result.textContent = "Body Mass Index : __"
    result.style.backgroundColor = "white"
    form.reset()

});


form.addEventListener('submit', function (e) {
    e.preventDefault();

    var name = userName.value;
    var h = parseFloat(height.value);
    var w = parseFloat(weight.value);

    if (h <= 0 || w <= 0) {
        alert("Invalid input");
        return;
    }

    var bmi;
    if (isMetric) {
        var hMeter = h / 100;
        bmi = w / (hMeter * hMeter);
    } else {
        bmi = (w / (h * h)) * 703;
    }

    var finalBmi = bmi.toFixed(1);

    if (bmi < 18.5) {
        result.style.backgroundColor = "#1c3f64"; // Blue
        result.textContent = "Underweight | BMI: " + finalBmi;
    }
    else if (bmi >= 18.5 && bmi < 24.9) {
        result.style.backgroundColor = "#8FC69F"; // Green
        result.textContent = "Normal | BMI: " + finalBmi;
    }
    else if (bmi >= 25 && bmi < 29.9) {
        result.style.backgroundColor = "#E4985E"; // Orange
        result.textContent = "Overweight | BMI: " + finalBmi;
    }
    else  {
        result.style.backgroundColor = "#900f0f"; // Red
        result.textContent = "Obese | BMI: " + finalBmi;
    }

    var userData = {
        name: name,
        bmi: finalBmi
    };

    var users = JSON.parse(localStorage.getItem("bmiUsers")) || [];
    users.push(userData);
    localStorage.setItem("bmiUsers", JSON.stringify(users));

    form.reset();
});


clrStorageBtn.addEventListener('click', function () {
    localStorage.clear();
})

