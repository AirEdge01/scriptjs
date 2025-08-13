const calculateTriangleArea = () => {
    const height = document.getElementById('triangleInput').value
    const base = document.getElementById('triangleInput').value
    const answer = (0.5 * (height) * (base))
    console.log(`${answer}cm²`);
    console.log(triangleDisplay.innerHTML);
    triangleDisplay.innerHTML = `<h3 class="text-light fw-bold text-center mt-2">${answer}cm²</h3>`
    
}

const calculateSquareArea = () => {
    const length = document.getElementById('squareInput').value
    const answer = ((length)**2)
    console.log(`${answer}cm²`);
    console.log(squareDisplay.innerHTML);
    squareDisplay.innerHTML = `<h3 class="text-light fw-bold text-center mt-2">${answer}cm²</h3>`
}

const calculateCircleArea = () => {
    const pi = 22/7
    const radius = document.getElementById('circleInput').value
    const answer = (pi * (radius**2)).toFixed(2)
    console.log(`${answer}cm²`);
    console.log(circleDisplay.innerHTML);
    circleDisplay.innerHTML = `<h3 class="text-success fw-bold text-center mt-2">${answer}cm²</h3>`
    
}

const calculateQuadrilateralArea = () => {
    const length1 = document.getElementById('quadrilateralInput').value
    const length2 = document.getElementById('quadrilateralInput').value
    const length3 = document.getElementById('quadrilateralInput').value
    const length4 = document.getElementById('quadrilateralInput').value
    const answer = ( (length1*length2*length3*length4))
    console.log(`${answer}cm²`);
    console.log(quadrilateralDisplay.innerHTML);
    quadrilateralDisplay.innerHTML = `<h3 class="text-light fw-bold text-center mt-2">${answer}cm²</h3>`
    
}

const calculateRhombusArea = () => {
    const d1 = document.getElementById('rhombusInput').value
    const d2 = document.getElementById('rhombusInput').value
    const answer = ((d1*d2)/2)
    console.log(`${answer}cm²`);
    console.log(rhombusDisplay.innerHTML);
    rhombusDisplay.innerHTML = `<h3 class="text-light fw-bold text-center mt-2">${answer}cm²</h3>`
}

const calculateTrapeziumArea = () => {
    const Area = document.getElementById('trapeziumInput').value
    const Base = document.getElementById('trapeziumInput').value
    const Height = document.getElementById('trapeziumInput').value
    const answer = ((Area + Base) * Height)
    console.log(`${answer}cm²`);
    console.log(trapeziumDisplay.innerHTML);
    trapeziumDisplay.innerHTML = `<h3 class="text-light fw-bold text-center mt-2">${answer}cm²</h3>`
}

// not responding
const calculateParallelogramArea = () => {
    const Base = document.getElementById('parallelogramInput').value
    const Height = document.getElementById('parallelogramInput').value
    const answer = (Base * Height)
    console.log(`${answer}cm²`);
    console.log(parallelogramDisplay.innerHTML);
    parallelogramDisplay.innerHTML = `<h3 class="text-light fw-bold text-center mt-2">${answer}cm²</h3>`
}


const calculateMassIndexArea = () => {
    const weight = document.getElementById('massIndexInput').value
    const height = document.getElementById('massIndexInput').value
    const answer = ((weight *  height)**2)
    console.log(`${answer}cm²`);
    console.log(massIndexDisplay.innerHTML);
    massIndexDisplay.innerHTML = `<h3 class="text-light fw-bold text-center mt-2">${answer}cm²</h3>`
}



