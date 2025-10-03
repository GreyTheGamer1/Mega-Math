/**
 * Math Engine - Handles all math problems and difficulty scaling
 */
class MathEngine {
    constructor() {
        this.currentGrade = 1;
        this.problemTypes = {
            1: ['addition', 'subtraction'],
            2: ['addition', 'subtraction', 'multiplication'],
            3: ['addition', 'subtraction', 'multiplication', 'division'],
            4: ['addition', 'subtraction', 'multiplication', 'division', 'fractions'],
            5: ['addition', 'subtraction', 'multiplication', 'division', 'fractions', 'decimals'],
            6: ['addition', 'subtraction', 'multiplication', 'division', 'fractions', 'decimals', 'percentages'],
            7: ['addition', 'subtraction', 'multiplication', 'division', 'fractions', 'decimals', 'percentages', 'algebra_basic'],
            8: ['addition', 'subtraction', 'multiplication', 'division', 'fractions', 'decimals', 'percentages', 'algebra_basic', 'geometry_basic'],
            9: ['algebra_basic', 'algebra_intermediate', 'geometry_basic', 'geometry_intermediate', 'statistics_basic', 'trigonometry_basic'],
            10: ['algebra_intermediate', 'algebra_advanced', 'geometry_intermediate', 'geometry_advanced', 'statistics_intermediate', 'trigonometry_basic'],
            11: ['algebra_advanced', 'geometry_advanced', 'statistics_advanced', 'trigonometry_intermediate', 'calculus_basic'],
            12: ['algebra_advanced', 'geometry_advanced', 'statistics_advanced', 'trigonometry_advanced', 'calculus_basic', 'calculus_intermediate']
        };
        
        this.difficultyRanges = {
            1: { min: 1, max: 10 },
            2: { min: 1, max: 20 },
            3: { min: 1, max: 50 },
            4: { min: 1, max: 100 },
            5: { min: 1, max: 200 },
            6: { min: 1, max: 500 },
            7: { min: 1, max: 1000 },
            8: { min: 1, max: 2000 },
            9: { min: 1, max: 5000 },
            10: { min: 1, max: 10000 },
            11: { min: 1, max: 50000 },
            12: { min: 1, max: 100000 }
        };
    }

    setGrade(grade) {
        this.currentGrade = grade;
    }

    generateProblem() {
        const availableTypes = this.problemTypes[this.currentGrade];
        const problemType = availableTypes[Math.floor(Math.random() * availableTypes.length)];
        const range = this.difficultyRanges[this.currentGrade];
        
        switch (problemType) {
            case 'addition':
                return this.generateAddition(range);
            case 'subtraction':
                return this.generateSubtraction(range);
            case 'multiplication':
                return this.generateMultiplication(range);
            case 'division':
                return this.generateDivision(range);
            case 'fractions':
                return this.generateFraction(range);
            case 'decimals':
                return this.generateDecimal(range);
            case 'percentages':
                return this.generatePercentage(range);
            case 'algebra_basic':
                return this.generateAlgebraBasic(range);
            case 'algebra_intermediate':
                return this.generateAlgebraIntermediate(range);
            case 'algebra_advanced':
                return this.generateAlgebraAdvanced(range);
            case 'geometry_basic':
                return this.generateGeometryBasic(range);
            case 'geometry_intermediate':
                return this.generateGeometryIntermediate(range);
            case 'geometry_advanced':
                return this.generateGeometryAdvanced(range);
            case 'statistics_basic':
                return this.generateStatisticsBasic(range);
            case 'statistics_intermediate':
                return this.generateStatisticsIntermediate(range);
            case 'statistics_advanced':
                return this.generateStatisticsAdvanced(range);
            case 'trigonometry_basic':
                return this.generateTrigonometryBasic(range);
            case 'trigonometry_intermediate':
                return this.generateTrigonometryIntermediate(range);
            case 'trigonometry_advanced':
                return this.generateTrigonometryAdvanced(range);
            case 'calculus_basic':
                return this.generateCalculusBasic(range);
            case 'calculus_intermediate':
                return this.generateCalculusIntermediate(range);
            default:
                return this.generateAddition(range);
        }
    }

    generateAddition(range) {
        const a = Math.floor(Math.random() * (range.max - range.min + 1)) + range.min;
        const b = Math.floor(Math.random() * (range.max - range.min + 1)) + range.min;
        return {
            num1: a,
            num2: b,
            operator: '+',
            answer: a + b,
            display: `${a} + ${b} = ?`,
            type: 'addition'
        };
    }

    generateSubtraction(range) {
        const a = Math.floor(Math.random() * (range.max - range.min + 1)) + range.min;
        const b = Math.floor(Math.random() * Math.min(a, range.max)) + range.min;
        return {
            num1: a,
            num2: b,
            operator: '-',
            answer: a - b,
            display: `${a} - ${b} = ?`,
            type: 'subtraction'
        };
    }

    generateMultiplication(range) {
        const a = Math.floor(Math.random() * Math.min(12, range.max)) + 1;
        const b = Math.floor(Math.random() * Math.min(12, range.max)) + 1;
        return {
            num1: a,
            num2: b,
            operator: '×',
            answer: a * b,
            display: `${a} × ${b} = ?`,
            type: 'multiplication'
        };
    }

    generateDivision(range) {
        const b = Math.floor(Math.random() * Math.min(12, range.max)) + 1;
        const answer = Math.floor(Math.random() * Math.min(12, range.max)) + 1;
        const a = b * answer;
        return {
            num1: a,
            num2: b,
            operator: '÷',
            answer: answer,
            display: `${a} ÷ ${b} = ?`,
            type: 'division'
        };
    }

    generateFraction(range) {
        const numerator = Math.floor(Math.random() * 10) + 1;
        const denominator = Math.floor(Math.random() * 10) + 2;
        const wholeNumber = Math.floor(Math.random() * 5);
        
        if (Math.random() < 0.5) {
            // Simple fraction addition
            const num2 = Math.floor(Math.random() * 10) + 1;
            const den2 = Math.floor(Math.random() * 10) + 2;
            const commonDen = this.lcm(denominator, den2);
            const newNum1 = numerator * (commonDen / denominator);
            const newNum2 = num2 * (commonDen / den2);
            const answer = newNum1 + newNum2;
            
            return {
                num1: `${numerator}/${denominator}`,
                num2: `${num2}/${den2}`,
                operator: '+',
                answer: answer,
                display: `${numerator}/${denominator} + ${num2}/${den2} = ?`,
                type: 'fractions'
            };
        } else {
            // Mixed number
            return {
                num1: `${wholeNumber} ${numerator}/${denominator}`,
                num2: '',
                operator: '',
                answer: wholeNumber + (numerator / denominator),
                display: `Convert ${wholeNumber} ${numerator}/${denominator} to decimal`,
                type: 'fractions'
            };
        }
    }

    generateDecimal(range) {
        const a = (Math.random() * 10).toFixed(1);
        const b = (Math.random() * 10).toFixed(1);
        const operation = Math.random() < 0.5 ? '+' : '-';
        const answer = operation === '+' ? 
            (parseFloat(a) + parseFloat(b)).toFixed(1) : 
            (parseFloat(a) - parseFloat(b)).toFixed(1);
        
        return {
            num1: a,
            num2: b,
            operator: operation,
            answer: parseFloat(answer),
            display: `${a} ${operation} ${b} = ?`,
            type: 'decimals'
        };
    }

    generatePercentage(range) {
        const number = Math.floor(Math.random() * 50) + 10;
        const percentage = Math.floor(Math.random() * 50) + 10;
        const answer = (number * percentage / 100).toFixed(1);
        
        return {
            num1: number,
            num2: percentage,
            operator: '%',
            answer: parseFloat(answer),
            display: `What is ${percentage}% of ${number}?`,
            type: 'percentages'
        };
    }

    checkAnswer(problem, userAnswer) {
        const tolerance = 0.01; // For decimal answers
        const isCorrect = Math.abs(parseFloat(userAnswer) - parseFloat(problem.answer)) < tolerance;
        
        return {
            correct: isCorrect,
            expected: problem.answer,
            userAnswer: userAnswer,
            explanation: this.getExplanation(problem, isCorrect)
        };
    }

    getExplanation(problem, isCorrect) {
        if (isCorrect) {
            return `Great job! ${problem.display.replace('?', problem.answer)}`;
        } else {
            return `Not quite. The correct answer is ${problem.answer}. ${problem.display.replace('?', problem.answer)}`;
        }
    }

    // Helper function for LCM
    lcm(a, b) {
        return (a * b) / this.gcd(a, b);
    }

    gcd(a, b) {
        if (b === 0) return a;
        return this.gcd(b, a % b);
    }

    // Get difficulty multiplier based on player level
    getDifficultyMultiplier(playerLevel) {
        return Math.min(1 + (playerLevel - 1) * 0.1, 2.0);
    }

    // Generate problem with level scaling
    generateScaledProblem(playerLevel) {
        const baseProblem = this.generateProblem();
        const multiplier = this.getDifficultyMultiplier(playerLevel);
        
        // Scale numbers for higher levels
        if (baseProblem.type === 'addition' || baseProblem.type === 'subtraction') {
            baseProblem.num1 = Math.floor(baseProblem.num1 * multiplier);
            baseProblem.num2 = Math.floor(baseProblem.num2 * multiplier);
            baseProblem.answer = baseProblem.type === 'addition' ? 
                baseProblem.num1 + baseProblem.num2 : 
                baseProblem.num1 - baseProblem.num2;
            baseProblem.display = `${baseProblem.num1} ${baseProblem.operator} ${baseProblem.num2} = ?`;
        }
        
        return baseProblem;
    }

    // ALGEBRA PROBLEMS
    generateAlgebraBasic(range) {
        const x = Math.floor(Math.random() * 20) + 1;
        const a = Math.floor(Math.random() * 10) + 1;
        const b = Math.floor(Math.random() * 20) + 1;
        const c = a * x + b;
        
        return {
            num1: `x`,
            num2: `${a}x + ${b} = ${c}`,
            operator: '=',
            answer: x,
            display: `Solve for x: ${a}x + ${b} = ${c}`,
            type: 'algebra_basic'
        };
    }

    generateAlgebraIntermediate(range) {
        const x = Math.floor(Math.random() * 10) + 1;
        const y = Math.floor(Math.random() * 10) + 1;
        const a = Math.floor(Math.random() * 5) + 1;
        const b = Math.floor(Math.random() * 5) + 1;
        const c = a * x + b * y;
        
        return {
            num1: `x`,
            num2: `${a}x + ${b}y = ${c}`,
            operator: '=',
            answer: x,
            display: `If y = ${y}, solve for x: ${a}x + ${b}y = ${c}`,
            type: 'algebra_intermediate'
        };
    }

    generateAlgebraAdvanced(range) {
        const x = Math.floor(Math.random() * 10) + 1;
        const a = Math.floor(Math.random() * 5) + 1;
        const b = Math.floor(Math.random() * 5) + 1;
        const c = a * x * x + b * x;
        
        return {
            num1: `x`,
            num2: `${a}x² + ${b}x = ${c}`,
            operator: '=',
            answer: x,
            display: `Solve for x: ${a}x² + ${b}x = ${c}`,
            type: 'algebra_advanced'
        };
    }

    // GEOMETRY PROBLEMS
    generateGeometryBasic(range) {
        const length = Math.floor(Math.random() * 20) + 5;
        const width = Math.floor(Math.random() * 20) + 5;
        const area = length * width;
        
        return {
            num1: `Rectangle`,
            num2: `length = ${length}, width = ${width}`,
            operator: '=',
            answer: area,
            display: `Find the area of a rectangle with length ${length} and width ${width}`,
            type: 'geometry_basic'
        };
    }

    generateGeometryIntermediate(range) {
        const radius = Math.floor(Math.random() * 10) + 3;
        const area = Math.PI * radius * radius;
        
        return {
            num1: `Circle`,
            num2: `radius = ${radius}`,
            operator: '=',
            answer: Math.round(area * 100) / 100,
            display: `Find the area of a circle with radius ${radius} (use π ≈ 3.14)`,
            type: 'geometry_intermediate'
        };
    }

    generateGeometryAdvanced(range) {
        const a = Math.floor(Math.random() * 10) + 3;
        const b = Math.floor(Math.random() * 10) + 3;
        const c = Math.sqrt(a * a + b * b);
        
        return {
            num1: `Triangle`,
            num2: `a = ${a}, b = ${b}`,
            operator: '=',
            answer: Math.round(c * 100) / 100,
            display: `Find the hypotenuse of a right triangle with sides ${a} and ${b}`,
            type: 'geometry_advanced'
        };
    }

    // STATISTICS PROBLEMS
    generateStatisticsBasic(range) {
        const numbers = [];
        for (let i = 0; i < 5; i++) {
            numbers.push(Math.floor(Math.random() * 20) + 1);
        }
        const sum = numbers.reduce((a, b) => a + b, 0);
        const mean = sum / numbers.length;
        
        return {
            num1: `Mean`,
            num2: `[${numbers.join(', ')}]`,
            operator: '=',
            answer: Math.round(mean * 100) / 100,
            display: `Find the mean of: ${numbers.join(', ')}`,
            type: 'statistics_basic'
        };
    }

    generateStatisticsIntermediate(range) {
        const numbers = [];
        for (let i = 0; i < 6; i++) {
            numbers.push(Math.floor(Math.random() * 20) + 1);
        }
        numbers.sort((a, b) => a - b);
        const median = (numbers[2] + numbers[3]) / 2;
        
        return {
            num1: `Median`,
            num2: `[${numbers.join(', ')}]`,
            operator: '=',
            answer: median,
            display: `Find the median of: ${numbers.join(', ')}`,
            type: 'statistics_intermediate'
        };
    }

    generateStatisticsAdvanced(range) {
        const n = Math.floor(Math.random() * 20) + 10;
        const p = Math.random() * 0.5 + 0.1;
        const expected = n * p;
        
        return {
            num1: `Expected Value`,
            num2: `n = ${n}, p = ${p.toFixed(2)}`,
            operator: '=',
            answer: Math.round(expected * 100) / 100,
            display: `Find the expected value: E(X) = n × p where n = ${n} and p = ${p.toFixed(2)}`,
            type: 'statistics_advanced'
        };
    }

    // TRIGONOMETRY PROBLEMS
    generateTrigonometryBasic(range) {
        const angle = Math.floor(Math.random() * 90) + 1;
        const radians = (angle * Math.PI) / 180;
        const sinValue = Math.sin(radians);
        
        return {
            num1: `sin(${angle}°)`,
            num2: '',
            operator: '=',
            answer: Math.round(sinValue * 1000) / 1000,
            display: `Find sin(${angle}°) (round to 3 decimal places)`,
            type: 'trigonometry_basic'
        };
    }

    generateTrigonometryIntermediate(range) {
        const angle = Math.floor(Math.random() * 90) + 1;
        const radians = (angle * Math.PI) / 180;
        const cosValue = Math.cos(radians);
        
        return {
            num1: `cos(${angle}°)`,
            num2: '',
            operator: '=',
            answer: Math.round(cosValue * 1000) / 1000,
            display: `Find cos(${angle}°) (round to 3 decimal places)`,
            type: 'trigonometry_intermediate'
        };
    }

    generateTrigonometryAdvanced(range) {
        const angle = Math.floor(Math.random() * 90) + 1;
        const radians = (angle * Math.PI) / 180;
        const tanValue = Math.tan(radians);
        
        return {
            num1: `tan(${angle}°)`,
            num2: '',
            operator: '=',
            answer: Math.round(tanValue * 1000) / 1000,
            display: `Find tan(${angle}°) (round to 3 decimal places)`,
            type: 'trigonometry_advanced'
        };
    }

    // CALCULUS PROBLEMS
    generateCalculusBasic(range) {
        const x = Math.floor(Math.random() * 10) + 1;
        const derivative = 2 * x;
        
        return {
            num1: `d/dx(x²)`,
            num2: `at x = ${x}`,
            operator: '=',
            answer: derivative,
            display: `Find the derivative of x² at x = ${x}`,
            type: 'calculus_basic'
        };
    }

    generateCalculusIntermediate(range) {
        const x = Math.floor(Math.random() * 10) + 1;
        const derivative = 3 * x * x;
        
        return {
            num1: `d/dx(x³)`,
            num2: `at x = ${x}`,
            operator: '=',
            answer: derivative,
            display: `Find the derivative of x³ at x = ${x}`,
            type: 'calculus_intermediate'
        };
    }
}

// Export for use in other modules
window.MathEngine = MathEngine;
