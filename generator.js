const min = document.getElementById('min');
const max = document.getElementById('max');
const genBtn = document.getElementById('generate');
const resetBtn = document.getElementById('reset');
const randNumDisplay = document.getElementById('randomNumber');

document.getElementById('generate').addEventListener('click', function() {
    const loader = document.getElementById('loader');
    const result = document.getElementById('randomNumber');
    loader.style.display = 'block';
    result.style.display = 'none';

    // Simulate async operation (e.g., 1 second delay)
    setTimeout(function() {
        genRandNum();
        loader.style.display = 'none';
        result.style.display = 'block';
    }, 500);
});

function genRandNum() {
    const minVal = parseInt(min.value);
    const maxVal = parseInt(max.value);

    if (isNaN(minVal) || isNaN(maxVal) || minVal >= maxVal) {
        alert("Please enter valid minimum and maximum values.");
        return;
    }

    const randNum = Math.floor(Math.random() * (maxVal - minVal + 1)) + minVal;
    randNumDisplay.textContent = randNum;
}

function reset() {
    min.value = 1;
    max.value = 20;
    randNumDisplay.textContent = "";
}

genBtn.addEventListener('click', genRandNum);
resetBtn.addEventListener('click', reset);