let case1 = {description: `A 21 year old patient is presented to the 
    ER with fever, aches, and pains, as well as diarrhea and vomiting.`,
    disease: "Ebola", tests: {history: `Patient has been to Congo on 
        a volunteer program helping poverty-stricken communities
        and returned to the United States two weeks ago.`,
    physicaltests:{},
    bloodtest: {
            "White Blood Cell": "2,800/µL",
            "Platelets": "85,000/µL",
            "Hemoglobin":"12.8 g/dL",
            "Sodium":"132 mmol/L",
            "Potassium":"3.2 mmol/L",
            "AST": "185 U/L",
            "ALT": "110 U/L",
            "Creatinine": "1.5 mg/dL",
            "Bilirubin":"1.8 mg/dL",
            "CRP": "Elevated"},
    imagingtests: {},
    specializedtests:`No bacterial growth`},
    diseaseDescription: `Ebola is a rare but serious disease 
    caused by Ebola virus. It can cause fever, fatigue, 
    gastrointestinal symptoms, and other complications.`
};
let case2 = {description: `A 44 year old patient presents to the ER with
    fever, chills, headaches, nausea, and decreased apetite.`, 
    disease: `Malaria`, tests: {history: `Patient returned from a trip
        Ghana ten days ago. Patient reports multiple bug bites.`, 
        bloodtest: {"WBC":"3800/µL",
                    "Hemoglobin":"11.2 g/dL",
                    "Platelets": "92,000/µL",
                    "Hemocrit": "34%",
                    "Sodium": "134 mmol/L",
                    "Potassium": "3.8 mmol/L",
                    "AST": "68 U/L",}}};
let cases = [case1];
let currentCase = cases[0];

function showTest(test) {
    let result = "<table>";

    for (let name in test) {
        result += `<tr><td>${name}</td><td align="right">${test[name]}</td></tr>`;
    }

    result += "</table>";
    return result;
};

const startCase = document.getElementById("startCase");
startCase.addEventListener("click", function(){
    document.getElementById("PatientOverview").innerHTML = currentCase.description;
});

const getPatientHistory = document.getElementById("GetHistory");
const historyResult = document.getElementById("PatientHistory");
getPatientHistory.addEventListener("click", function(){
    historyResult.innerHTML = currentCase.tests.history;
});

const bloodTest = document.getElementById("BloodTest");
const bloodTestResult = document.getElementById("BloodTestResult");
bloodTest.addEventListener("click", function(){
    bloodTestResult.innerHTML = showTest(currentCase.tests.bloodtest);
});

const physical = document.getElementById("PhysicalExam");
const physicalresults = document.getElementById("PhysicalExamResult");
physical.addEventListener("click", function(){
    physicalresults.textContent = currentCase.tests.physicaltests;
});

const imaging = document.getElementById("ImagingTest");
const imagingresults = document.getElementById("ImagingResult");
imaging.addEventListener("click", function(){
    imagingresults.innerHTML = currentCase.tests.imagingtests;
});

const getspecializedtests = document.getElementById("AdditionalTests");
const specializedtestsresults = document.getElementById("AdditionalTestResult");
getspecializedtests.addEventListener("click", function(){
    specializedtestsresults.innerHTML = currentCase.tests.specializedtests;
});

const diseaseButton = document.getElementById("diseaseButton");

const submitGuess = document.getElementById("guess");

submitGuess.addEventListener("click", function(){
    let guessInput = document.getElementById("diagnosisGuess");
    if (guessInput.value.trim().toLowerCase() === currentCase.disease.toLowerCase()) {
        document.getElementById("guessResult").textContent = "Correct diagnosis!";
        diseaseButton.style.display = "inline-block";
    } 
    else {
        document.getElementById("guessResult").textContent = "Incorrect. Try again!";
        guessInput.value = "";
    }
});

diseaseButton.addEventListener("click", function(){
    document.getElementById("diseaseTitle").textContent =currentCase.disease;
    document.getElementById("diseaseDescription").textContent =currentCase.diseaseDescription;
    const modal = new bootstrap.Modal(document.getElementById("diseaseModal"));
    modal.show();
});

const reset = document.getElementById("NewCase");
reset.addEventListener("click", function(){
    document.getElementById("PatientOverview").innerHTML = `
    Patient Overview will show here. Press 'Start Case' to begin`
    historyResult.innerHTML = "Patient History will appear here";
    bloodTestResult.innerHTML = "Results of the Blood Test will appear here";
    physicalresults.innerHTML = "Examination results will appear here";
    imagingresults.innerHTML = "Imaging results will appear here";
    specializedtestsresults.innerHTML = "Specialzed test results will appear here";
    document.getElementById("diagnosisGuess").value = "";
    document.getElementById("guessResult").textContent = "Results will appear here";
    diseaseButton.style.display = "none";
});
