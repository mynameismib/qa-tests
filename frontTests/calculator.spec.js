const { test, expect } = require('@playwright/test');
const { CalculatorPage } = require('../pages/calculatorPage');

test.describe('Calculator page full test', () => {
    let calculatorPage;

    test.beforeEach(async ({ page }) => {
        calculatorPage = new CalculatorPage(page);
        await calculatorPage.goto();
    });


    test('Select build Prototype, fill numbers, choose all operations, calculate and get result', async () => {
        // 1. Select build Prototype
        await calculatorPage.buildSelector('Prototype');

        // 2. Fill numbers
        await calculatorPage.fillNumbers('2', '3');

        // 3. Select operation
        await calculatorPage.selectOperationDropdown.selectOption('Add'); 

        // 4. Click calculate
        await calculatorPage.calculate();

        // 5. Verify result
        let result = await calculatorPage.getResult();
        expect(result).toBe('5'); // 2 + 3 = 5

        // 6. Select Subtract operation
        await calculatorPage.clickClear();

        // 7. Select Subtract operation
        await calculatorPage.selectOperationDropdown.selectOption('Subtract');

        // 8. Click calculate again
        await calculatorPage.calculate();

        // 9. Verify result again
        result = await calculatorPage.getResult();
        expect(result).toBe('-1'); // 2 - 3 = -1

        // 10. Select Subtract operation
        await calculatorPage.clickClear();

        // 11. Select operation 
        await calculatorPage.selectOperationDropdown.selectOption('Multiply');

        // 12. Click calculate again
        await calculatorPage.calculate();

        // 13. Verify result again
        result = await calculatorPage.getResult();
        expect(result).toBe('6'); // 2 + 3 = 6

        // 14. Select Subtract operation
        await calculatorPage.clickClear();

        // 15. Select operation 
        await calculatorPage.selectOperationDropdown.selectOption('Divide');

        // 16. Click calculate again
        await calculatorPage.calculate();

        // 17. Verify result again
        result = await calculatorPage.getResult();
        expect(result).toBe('0.6666666666666666'); // 2 / 3 = 0.6666666666666666

        // 18. Select Subtract operation
        await calculatorPage.clickClear();

        // 19. Select operation 
        await calculatorPage.selectOperationDropdown.selectOption('Concatenate');

        // 20. Click calculate again
        await calculatorPage.calculate();

        // 21. Verify result again
        result = await calculatorPage.getResult();
        expect(result).toBe('23'); // 2 concatenated with 3 = 23

        // 22. Select Subtract operation
        await calculatorPage.clickClear();


    });

});