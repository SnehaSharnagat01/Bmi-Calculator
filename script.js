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
    e.preventDefault()

    var name = userName.value;
    var h = height.value;
    var w = weight.value;

    if (h <= 0 || w <= 0) {
        alert("Invalid input")
        return;
    }

    var bmi;

    if (isMetric) {
        var hMeter = h / 100;
        bmi = w / (hMeter * hMeter);
    } else {
        bmi = (w / (h * h)) * 703;
    }

    // Result condition
    if (bmi < 18.5) {
        result.style.backgroundColor = "#93B4D7"
        result.textContent = "Underweight | BMI: " + bmi.toFixed(1)
    }
    else if (bmi < 25) {
        result.style.backgroundColor = "#8FC69F"
        result.textContent = "Normal | BMI: " + bmi.toFixed(1)
    }
    else if (bmi < 30) {
        result.style.backgroundColor = "#E4985E"
        result.textContent = "Overweight | BMI: " + bmi.toFixed(1)
    }
    else {
        
        result.textContent = "Obese | BMI: " + bmi.toFixed(1)
    }

    // Save to local storage
    var userData = {
        name: name,
        height: h,
        weight: w,
        bmi: bmi.toFixed(1)
    }

    var users = JSON.parse(localStorage.getItem("bmiUsers")) || [];
    users.push(userData);
    localStorage.setItem("bmiUsers", JSON.stringify(users));

    // form.reset()
})


clrStorageBtn.addEventListener('click',function(){
    localStorage.clear();
})

