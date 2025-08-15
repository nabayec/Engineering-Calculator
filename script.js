// Engineer's Calculator - Main JavaScript File

class EngineersCalculator {
    constructor() {
        this.initializeElements();
        this.bindEvents();
        this.calculatorState = {
            currentValue: '0',
            previousValue: null,
            operation: null,
            waitingForOperand: false
        };
    }

    initializeElements() {
        // Length conversion elements
        this.metersInput = document.getElementById('meters');
        this.feetInput = document.getElementById('feet');
        this.inchesInput = document.getElementById('inches');
        this.millimetersInput = document.getElementById('millimeters');
        this.cmInput = document.getElementById('cm-input');
        this.inchesInput2 = document.getElementById('inches-input');

        // New feet conversion elements
        this.feetToHaatInput = document.getElementById('feet-to-haat');
        this.feetToMetersInput = document.getElementById('feet-to-meters');
        this.haatToFeetInput = document.getElementById('haat-to-feet');

        // Result elements
        this.metersToFeet = document.getElementById('meters-to-feet');
        this.metersToInches = document.getElementById('meters-to-inches');
        this.imperialToMeters = document.getElementById('imperial-to-meters');
        this.mmToCm = document.getElementById('mm-to-cm');
        this.mmToInches = document.getElementById('mm-to-inches');
        this.mmToFeet = document.getElementById('mm-to-feet');
        this.otherToMm = document.getElementById('other-to-mm');

        // New result elements
        this.feetToHaatResult = document.getElementById('feet-to-haat-result');
        this.feetToMetersResult = document.getElementById('feet-to-meters-result');
        this.haatToFeetResult = document.getElementById('haat-to-feet-result');

        // Calculator elements
        this.displayCurrent = document.getElementById('display-current');
        this.displayHistory = document.getElementById('display-history');
        this.calculatorButtons = document.querySelectorAll('.calc-btn');
    }

    bindEvents() {
        // Length conversion events
        this.metersInput.addEventListener('input', () => this.convertMetersToImperial());
        this.feetInput.addEventListener('input', () => this.convertImperialToMeters());
        this.inchesInput.addEventListener('input', () => this.convertImperialToMeters());
        this.millimetersInput.addEventListener('input', () => this.convertMillimetersToOther());
        this.cmInput.addEventListener('input', () => this.convertOtherToMillimeters());
        this.inchesInput2.addEventListener('input', () => this.convertOtherToMillimeters());

        // New feet conversion events
        this.feetToHaatInput.addEventListener('input', () => this.convertFeetToHaat());
        this.feetToMetersInput.addEventListener('input', () => this.convertFeetToMeters());
        this.haatToFeetInput.addEventListener('input', () => this.convertHaatToFeet());

        // Calculator events
        this.calculatorButtons.forEach(button => {
            button.addEventListener('click', (e) => this.handleCalculatorClick(e));
        });

        // Keyboard support
        document.addEventListener('keydown', (e) => this.handleKeyboard(e));
    }

    // Length Conversion Methods
    convertMetersToImperial() {
        const meters = parseFloat(this.metersInput.value) || 0;
        
        // Convert to feet (1 meter = 3.28084 feet)
        const feet = meters * 3.28084;
        
        // Convert to inches (1 meter = 39.3701 inches)
        const inches = meters * 39.3701;
        
        this.updateResult(this.metersToFeet, feet.toFixed(3));
        this.updateResult(this.metersToInches, inches.toFixed(3));
    }

    convertImperialToMeters() {
        const feet = parseFloat(this.feetInput.value) || 0;
        const inches = parseFloat(this.inchesInput.value) || 0;
        
        // Convert to meters (1 foot = 0.3048 meters, 1 inch = 0.0254 meters)
        const totalMeters = (feet * 0.3048) + (inches * 0.0254);
        
        this.updateResult(this.imperialToMeters, totalMeters.toFixed(4));
    }

    // New Feet Conversion Methods
    convertFeetToHaat() {
        const feet = parseFloat(this.feetToHaatInput.value) || 0;
        
        // Convert feet to haat (1 haat = 1.5 feet approximately)
        const haat = feet / 1.5;
        
        this.updateResult(this.feetToHaatResult, haat.toFixed(3));
    }

    convertFeetToMeters() {
        const feet = parseFloat(this.feetToMetersInput.value) || 0;
        
        // Convert feet to meters (1 foot = 0.3048 meters)
        const meters = feet * 0.3048;
        
        this.updateResult(this.feetToMetersResult, meters.toFixed(4));
    }

    convertHaatToFeet() {
        const haat = parseFloat(this.haatToFeetInput.value) || 0;
        
        // Convert haat to feet (1 haat = 1.5 feet approximately)
        const feet = haat * 1.5;
        
        this.updateResult(this.haatToFeetResult, feet.toFixed(3));
    }

    convertMillimetersToOther() {
        const mm = parseFloat(this.millimetersInput.value) || 0;
        
        // Convert to cm (1 cm = 10 mm)
        const cm = mm / 10;
        
        // Convert to inches (1 inch = 25.4 mm)
        const inches = mm / 25.4;
        
        // Convert to feet (1 foot = 304.8 mm)
        const feet = mm / 304.8;
        
        this.updateResult(this.mmToCm, cm.toFixed(2));
        this.updateResult(this.mmToInches, inches.toFixed(3));
        this.updateResult(this.mmToFeet, feet.toFixed(4));
    }

    convertOtherToMillimeters() {
        const cm = parseFloat(this.cmInput.value) || 0;
        const inches = parseFloat(this.inchesInput2.value) || 0;
        
        // Convert to millimeters
        const cmToMm = cm * 10;
        const inchesToMm = inches * 25.4;
        
        // Use whichever input has a value, or sum if both have values
        let totalMm = 0;
        if (cm > 0) totalMm += cmToMm;
        if (inches > 0) totalMm += inchesToMm;
        
        this.updateResult(this.otherToMm, totalMm.toFixed(1));
    }

    updateResult(element, value) {
        if (element) {
            element.textContent = value;
            // Add animation effect
            element.style.animation = 'none';
            element.offsetHeight; // Trigger reflow
            element.style.animation = 'fadeInUp 0.5s ease-out';
        }
    }

    // Calculator Methods
    handleCalculatorClick(e) {
        const button = e.target;
        const action = button.dataset.action;
        const value = button.dataset.value;

        if (action) {
            this.handleOperator(action);
        } else if (value !== undefined) {
            this.handleNumber(value);
        }
    }

    handleNumber(num) {
        if (this.calculatorState.waitingForOperand) {
            this.calculatorState.currentValue = num;
            this.calculatorState.waitingForOperand = false;
        } else {
            this.calculatorState.currentValue = this.calculatorState.currentValue === '0' ? num : this.calculatorState.currentValue + num;
        }
        this.updateDisplay();
    }

    handleOperator(operator) {
        const inputValue = parseFloat(this.calculatorState.currentValue);

        if (this.calculatorState.previousValue === null && !isNaN(inputValue)) {
            this.calculatorState.previousValue = inputValue;
        } else if (this.calculatorState.operation) {
            const result = this.performCalculation();
            this.calculatorState.currentValue = String(result);
            this.calculatorState.previousValue = result;
        }

        this.calculatorState.waitingForOperand = true;
        this.calculatorState.operation = operator;

        if (operator === 'clear') {
            this.clear();
        } else if (operator === 'backspace') {
            this.backspace();
        } else if (operator === 'percent') {
            this.percent();
        }

        this.updateDisplay();
    }

    performCalculation() {
        const inputValue = parseFloat(this.calculatorState.currentValue);
        const previousValue = this.calculatorState.previousValue;

        if (this.calculatorState.operation === 'add') {
            return previousValue + inputValue;
        } else if (this.calculatorState.operation === 'subtract') {
            return previousValue - inputValue;
        } else if (this.calculatorState.operation === 'multiply') {
            return previousValue * inputValue;
        } else if (this.calculatorState.operation === 'divide') {
            return previousValue / inputValue;
        }

        return inputValue;
    }

    clear() {
        this.calculatorState = {
            currentValue: '0',
            previousValue: null,
            operation: null,
            waitingForOperand: false
        };
        this.displayHistory.textContent = '';
    }

    backspace() {
        if (this.calculatorState.currentValue.length > 1) {
            this.calculatorState.currentValue = this.calculatorState.currentValue.slice(0, -1);
        } else {
            this.calculatorState.currentValue = '0';
        }
    }

    percent() {
        const value = parseFloat(this.calculatorState.currentValue);
        this.calculatorState.currentValue = String(value / 100);
    }

    updateDisplay() {
        this.displayCurrent.textContent = this.calculatorState.currentValue;
        
        // Update history display
        if (this.calculatorState.operation && this.calculatorState.previousValue !== null) {
            const operationSymbol = this.getOperationSymbol(this.calculatorState.operation);
            this.displayHistory.textContent = `${this.calculatorState.previousValue} ${operationSymbol}`;
        }
    }

    getOperationSymbol(operation) {
        const symbols = {
            'add': '+',
            'subtract': '−',
            'multiply': '×',
            'divide': '÷'
        };
        return symbols[operation] || operation;
    }

    // Keyboard Support
    handleKeyboard(e) {
        const key = e.key;
        
        if (key >= '0' && key <= '9' || key === '.') {
            this.handleNumber(key);
        } else if (key === '+' || key === '-') {
            this.handleOperator(key === '+' ? 'add' : 'subtract');
        } else if (key === '*') {
            this.handleOperator('multiply');
        } else if (key === '/') {
            this.handleOperator('divide');
        } else if (key === 'Enter' || key === '=') {
            this.handleOperator('equals');
        } else if (key === 'Escape') {
            this.handleOperator('clear');
        } else if (key === 'Backspace') {
            this.handleOperator('backspace');
        } else if (key === '%') {
            this.handleOperator('percent');
        }
    }

    // Utility Methods
    formatNumber(num) {
        return parseFloat(num).toLocaleString('en-US', {
            maximumFractionDigits: 8,
            minimumFractionDigits: 0
        });
    }

    // Auto-convert on page load
    initializeConversions() {
        this.convertMetersToImperial();
        this.convertImperialToMeters();
        this.convertMillimetersToOther();
        this.convertOtherToMillimeters();
        this.convertFeetToHaat();
        this.convertFeetToMeters();
        this.convertHaatToFeet();
    }
}

// Initialize the calculator when the page loads
document.addEventListener('DOMContentLoaded', () => {
    const calculator = new EngineersCalculator();
    calculator.initializeConversions();
    
    // Add some visual feedback for successful initialization
    console.log('🔧 Engineer\'s Calculator initialized successfully!');
    
    // Add a subtle animation to the header
    const header = document.querySelector('.calculator-header');
    if (header) {
        header.style.animation = 'fadeInUp 1s ease-out';
    }
});

// Add some additional utility functions
function addUnitConversionListeners() {
    // Real-time conversion with debouncing
    let conversionTimeout;
    
    function debounceConversion(func, delay) {
        clearTimeout(conversionTimeout);
        conversionTimeout = setTimeout(func, delay);
    }
    
    // Add smooth scrolling for better UX
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
}

// Initialize utility functions
document.addEventListener('DOMContentLoaded', addUnitConversionListeners);
