const { AppUrls } = require('../pages/urls');
class TheNumberGame {
    constructor(page) {
        this.page = page;
        this.pageTitle = page.locator('div', {hasText: 'The Number Game'}).first();
        this.instructionsBtn = page.locator('a[href="./random-game-instructions.html"]');
        this.diceBuildSelector = page.locator('#buildNumber');
        this.rollDiceBtn = page.locator('#rollDiceButton');
        this.numberGuessInput = page.locator('#numberGuess');
        this.submitBtn = page.locator('#submitButton');
        this.feedbackLabel = page.locator('#feedbackLabel');
    }

// Get to the page methods
async goto() {
    await this.page.goto(AppUrls.NUMBER_GAME);
}

// Clicking instruction button methods
async clickInstructionsButton() {
    await this.instructionsBtn.waitFor({ state: 'visible'});
    await this.instructionsBtn.click();
}

// Choosing the build methods
async clickDiceBuildSelector(optionValue) {
    await this.diceBuildSelector.scrollIntoViewIfNeeded();
    await this.diceBuildSelector.selectOption(optionValue);
}

// Clicking the rolling dice methods
async clickRollDiceBtn() {
    await this.rollDiceBtn.waitFor({ state: 'visible'});
    await this.rollDiceBtn.click();
}

// Guessing the number methods
async guessTheNumberInput(value) {
    await this.numberGuessInput.fill(value);
}

async clickSubmitButton() {
    await this.submitBtn.waitFor({ state: 'visible' });
    await this.submitBtn.click();
}

async guesTheNumber() {
    let numberInput = 0;
    
    while (true) {
        await this.guessTheNumberInput(numberInput.toString());
        await this.clickSubmitButton();
        await this.feedbackLabel.waitFor({ state: 'visible'});
        
        const feedbackText = await this.feedbackLabel.textContent();

        if (feedbackText.includes('Correct')) {
            console.log(`The correct number is ${numberInput}`);
            break;
        }

        numberInput++;
    }
}

}

module.exports = { TheNumberGame };

