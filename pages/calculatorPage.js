// pages/calculatorPage.js
class CalculatorPage {
    constructor(page) {
        this.page = page;
        this.pageTitle = page.locator('div.intro-heading');
        this.selectBuild = page.locator('#selectBuild');
        this.number1Field = page.locator('#number1Field');
        this.number2Field = page.locator('#number2Field');
        this.selectOperationDropdown = page.locator('#selectOperationDropdown');
        this.calculateButton = page.locator('#calculateButton');
        this.answerField = page.locator('#numberAnswerField');
        this.pageTitle = page.locator('div.intro-heading');
        this.clearButton = page.locator('#clearButton');
        this.errorMessage = page.locator('#errorMsgField');
    }

    // Navighează la pagina calculatoare
    async goto() {
        await this.page.goto('https://testsheepnz.github.io/BasicCalculator.html');
    }

    async buildSelector(optionValue) {
        await this.selectBuild.selectOption(optionValue);
    }


    async fillNumbers(num1, num2) {
        await this.number1Field.fill(num1);
        await this.number2Field.fill(num2);
    }

    async calculate() {
        await this.calculateButton.scrollIntoViewIfNeeded();
        await this.calculateButton.click({ force: true });
    }

    async getResult() {
        return await this.answerField.inputValue();
    }

    async clickClear() {
        await this.clearButton.waitFor({ state: 'visible' });
        await this.clearButton.click();
    }

}

module.exports = { CalculatorPage };