const monthlySalaryInput = document.getElementById('monthlySalary');
const employmentMonthsInput = document.getElementById('employmentMonths');
const customDaysInput = document.getElementById('customDays');
const calculateBtn = document.getElementById('calculateBtn');
const resetBtn = document.getElementById('resetBtn');
const resultCard = document.getElementById('resultCard');
const dailyBenefitEl = document.getElementById('dailyBenefit');
const estimatedDaysEl = document.getElementById('estimatedDays');
const totalBenefitEl = document.getElementById('totalBenefit');

function formatKRW(value) {
    return new Intl.NumberFormat('ko-KR').format(Math.round(value)) + '원';
}

function estimateBenefitDays(months) {
    if (months < 3) return 0;
    if (months < 6) return 90;
    if (months < 12) return 120;
    if (months < 24) return 180;
    return 240;
}

function calculateBenefit() {
    const monthlySalary = parseFloat(monthlySalaryInput.value);
    const employmentMonths = parseInt(employmentMonthsInput.value, 10);
    const customDays = parseInt(customDaysInput.value, 10);

    if (isNaN(monthlySalary) || monthlySalary <= 0) {
        alert('월 평균 급여를 정확히 입력해주세요.');
        return;
    }

    if (isNaN(employmentMonths) || employmentMonths < 0) {
        alert('고용 기간(개월)을 정확히 입력해주세요.');
        return;
    }

    const dailyAverageWage = monthlySalary / 30;
    const dailyBenefit = dailyAverageWage * 0.6;
    const estimatedDays = customDays > 0 ? customDays : estimateBenefitDays(employmentMonths);
    const totalBenefit = dailyBenefit * estimatedDays;

    dailyBenefitEl.textContent = formatKRW(dailyBenefit);
    estimatedDaysEl.textContent = estimatedDays + '일';
    totalBenefitEl.textContent = formatKRW(totalBenefit);
    resultCard.hidden = false;
}

function resetForm() {
    monthlySalaryInput.value = '';
    employmentMonthsInput.value = '';
    customDaysInput.value = '';
    resultCard.hidden = true;
}

calculateBtn.addEventListener('click', calculateBenefit);
resetBtn.addEventListener('click', resetForm);
