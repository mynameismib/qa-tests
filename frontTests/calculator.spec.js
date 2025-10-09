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

    test('Wrong scenario - letters instead of numbers', async () => {
        // Fill the fields and click calculate for 'Add' method
        await calculatorPage.buildSelector('Prototype');
        await calculatorPage.fillNumbers('asd', 'asd');
        await calculatorPage.selectOperationDropdown.selectOption('Add'); 
        await calculatorPage.calculate();
        await expect(calculatorPage.errorMessage).toHaveText('Number 1 is not a number')
        let result = await calculatorPage.getResult();
        expect(result).toBe('');

        await calculatorPage.clickClear();
        await calculatorPage.fillNumbers('/*', '/*'); 
        await calculatorPage.calculate();
        await expect(calculatorPage.errorMessage).toHaveText('Number 1 is not a number')
        result = await calculatorPage.getResult();
        expect(result).toBe('');


        // Fill the fields and click calculate for 'Subtract' method
        await calculatorPage.clickClear();
        await calculatorPage.buildSelector('Prototype');
        await calculatorPage.fillNumbers('asd', 'asd');
        await calculatorPage.selectOperationDropdown.selectOption('Subtract'); 
        await calculatorPage.calculate();
        result = await calculatorPage.getResult();
        await expect(calculatorPage.errorMessage).toHaveText('Number 1 is not a number')
        expect(result).toBe('');

        await calculatorPage.clickClear();
        await calculatorPage.fillNumbers('/*', '/*'); 
        await calculatorPage.calculate();
        await expect(calculatorPage.errorMessage).toHaveText('Number 1 is not a number')
        result = await calculatorPage.getResult();
        expect(result).toBe('');


        // Fill the fields and click calculate for 'Multiply' method
        await calculatorPage.clickClear();
        await calculatorPage.buildSelector('Prototype');
        await calculatorPage.fillNumbers('asd', 'asd');
        await calculatorPage.selectOperationDropdown.selectOption('Multiply'); 
        await calculatorPage.calculate();
        result = await calculatorPage.getResult();
        await expect(calculatorPage.errorMessage).toHaveText('Number 1 is not a number')
        expect(result).toBe('');

        await calculatorPage.clickClear();
        await calculatorPage.fillNumbers('/*', '/*'); 
        await calculatorPage.calculate();
        await expect(calculatorPage.errorMessage).toHaveText('Number 1 is not a number')
        result = await calculatorPage.getResult();
        expect(result).toBe('');


        // Fill the fields and click calculate for 'Divide' method
        await calculatorPage.clickClear();
        await calculatorPage.buildSelector('Prototype');
        await calculatorPage.fillNumbers('asd', 'asd');
        await calculatorPage.selectOperationDropdown.selectOption('Divide'); 
        await calculatorPage.calculate();
        result = await calculatorPage.getResult();
        await expect(calculatorPage.errorMessage).toHaveText('Number 1 is not a number')
        expect(result).toBe('');

        await calculatorPage.clickClear();
        await calculatorPage.fillNumbers('/*', '/*'); 
        await calculatorPage.calculate();
        await expect(calculatorPage.errorMessage).toHaveText('Number 1 is not a number')
        result = await calculatorPage.getResult();
        expect(result).toBe('');


        // Fill the fields and click calculate for 'Concatenate' method
        await calculatorPage.clickClear();

        await calculatorPage.buildSelector('Prototype');
        await calculatorPage.fillNumbers('asd', 'asd');
        await calculatorPage.selectOperationDropdown.selectOption('Concatenate'); 
        await calculatorPage.calculate();
        result = await calculatorPage.getResult();
        await expect(calculatorPage.errorMessage).toHaveText('')
        expect(result).toBe('asdasd');

        await calculatorPage.clickClear();
        await calculatorPage.fillNumbers('/*', '/*'); 
        await calculatorPage.calculate();
        await expect(calculatorPage.errorMessage).toHaveText('')
        result = await calculatorPage.getResult();
        expect(result).toBe('/*/*');


        // Final click on 'Clear'
        await calculatorPage.clickClear();


    });

});