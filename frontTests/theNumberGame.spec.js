const { test, expect } = require('@playwright/test');
const { TheNumberGame } = require('../pages/theNumberGamePage');
const { AppUrls } = require('../pages/urls');

test.describe('Testing the guessing number of two dices with 6 faces', () => {
    let theNumberGame;

    test.beforeEach(async ({ page }) => {
        theNumberGame = new TheNumberGame(page);
        await theNumberGame.goto();
    });

    test('Testing the documentation, exercises and builds buttons', async () => {
        //1. Clicking on the instructions button 
        await theNumberGame.clickInstructionsButton()   
        await expect(theNumberGame.page).toHaveURL(AppUrls.INSTRUCTIONS_FOR_NUMBER_GAME)

        //2. Going back
        await theNumberGame.page.goBack();
        await expect(theNumberGame.pageTitle).toBeVisible();
        await expect(theNumberGame.page).toHaveURL(AppUrls.NUMBER_GAME);

        //3. Testing the Guessing game
        await theNumberGame.clickDiceBuildSelector('Demo');
        await theNumberGame.page.waitForTimeout(100);
        await theNumberGame.clickRollDiceBtn();
        await theNumberGame.numberGuessInput.scrollIntoViewIfNeeded();
        await expect(theNumberGame.numberGuessInput).toBeVisible();
        await theNumberGame.guesTheNumber();

    }); 




});