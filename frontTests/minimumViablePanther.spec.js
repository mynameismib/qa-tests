const { test, expect } = require('@playwright/test');
const { MinimumViablePanther } = require('../pages/minimumViablePanther'); 
const { AppUrls } = require('../pages/urls');

test.describe('Minimum Viable Panther page full test', () => {
    let minimumViablePantherPage;

    test.beforeEach(async ({ page }) => {
        minimumViablePantherPage = new MinimumViablePanther(page);
        await minimumViablePantherPage.goto()
    });


    test('Testing the documentation, exercises and builds buttons', async () => {
        //1. Clicking on documentation button
        await minimumViablePantherPage.clickOnDocumentation();
        await expect(minimumViablePantherPage.page).toHaveURL(AppUrls.DOCUMENTATION);

        //2. Going back
        await minimumViablePantherPage.page.goBack();
        await expect(minimumViablePantherPage.pageTitle).toBeVisible();
        await expect(minimumViablePantherPage.page).toHaveURL(AppUrls.BASE);

        //3. Clicking on exercises button
        await minimumViablePantherPage.clickOnExercises();
        await expect(minimumViablePantherPage.page).toHaveURL(AppUrls.EXERCISES);

        //4. Going back
        await minimumViablePantherPage.page.goBack();
        await expect(minimumViablePantherPage.pageTitle).toBeVisible();
        await expect(minimumViablePantherPage.page).toHaveURL(AppUrls.BASE);

        //5. Clicking on builds button
        await minimumViablePantherPage.clickOnBuilds();
        await expect(minimumViablePantherPage.page).toHaveURL(AppUrls.BUILDS);

        //6. Going back
        await minimumViablePantherPage.page.goBack();
        await expect(minimumViablePantherPage.pageTitle).toBeVisible();
        await expect(minimumViablePantherPage.page).toHaveURL(AppUrls.BASE);

        //7.Filling in the initial fuel field
        await minimumViablePantherPage.initialFuel('1500');
        await minimumViablePantherPage.page.waitForTimeout(100);
        //8. Selecting the number of missles
        await minimumViablePantherPage.numberOfMissiles('4') ;
        await minimumViablePantherPage.page.waitForTimeout(100);
        //9. Selecting the number of dumb bombs
        await minimumViablePantherPage.numberOfDumbBombs('4');
        await minimumViablePantherPage.page.waitForTimeout(100);
        //10. Clicking on Load button
        await minimumViablePantherPage.clickLoadBtn();
        //11. Wait for timeout
        await minimumViablePantherPage.page.waitForTimeout(500);


        //12. Expecting the following results:
        let loadAircraftLegResults = await minimumViablePantherPage.aircraftLegResults();
        let altitudeResults = await minimumViablePantherPage.aircraftAltitudeResults();
        let allUpWeight = await minimumViablePantherPage.allUpWeightResults();
        let remainingFuel = await minimumViablePantherPage.fuelRemainingResults();
        let fuelUsedLastLegResults = await minimumViablePantherPage.fuelUsedLastLegResults();
        expect(loadAircraftLegResults).toBe('0');
        expect(altitudeResults).toBe('0');
        expect(allUpWeight).toBe('10500');
        expect(remainingFuel).toBe('1500');
        expect(fuelUsedLastLegResults).toBe('0');

        //13. Filling in the speed and distance and click "Apply"
        await minimumViablePantherPage.moveTypeDropdownSelector('Cruise');
        await minimumViablePantherPage.page.waitForTimeout(100);
        await minimumViablePantherPage.fillAircraftSpeedInput('500');
        await minimumViablePantherPage.page.waitForTimeout(100);
        await minimumViablePantherPage.fillAircraftDistanceInput('100');
        await minimumViablePantherPage.page.waitForTimeout(100);
        await minimumViablePantherPage.clickApplyCruiseButton();
        await minimumViablePantherPage.page.waitForTimeout(500);

        //14. Expecting results
        loadAircraftLegResults = await minimumViablePantherPage.aircraftLegResults();
        altitudeResults = await minimumViablePantherPage.aircraftAltitudeResults();
        allUpWeight = await minimumViablePantherPage.allUpWeightResults();
        remainingFuel = await minimumViablePantherPage.fuelRemainingResults();
        fuelUsedLastLegResults = await minimumViablePantherPage.fuelUsedLastLegResults();
        expect(loadAircraftLegResults).toBe('1');
        expect(altitudeResults).toBe('0');
        expect(allUpWeight).toBe('9992.4');
        expect(remainingFuel).toBe('992.4');
        expect(fuelUsedLastLegResults).toBe('507.6');

        //15. Filling climb altitude and click "Apply"
        await minimumViablePantherPage.moveTypeDropdownSelector('Climb');
        await minimumViablePantherPage.fillClimbAltitudeInput('100');
        await minimumViablePantherPage.page.waitForTimeout(500);
        await minimumViablePantherPage.clickApplyClimbButton();

        //16. Expecting results
        loadAircraftLegResults = await minimumViablePantherPage.aircraftLegResults();
        altitudeResults = await minimumViablePantherPage.aircraftAltitudeResults();
        allUpWeight = await minimumViablePantherPage.allUpWeightResults();
        remainingFuel = await minimumViablePantherPage.fuelRemainingResults();
        fuelUsedLastLegResults = await minimumViablePantherPage.fuelUsedLastLegResults();
        expect(loadAircraftLegResults).toBe('2');
        expect(altitudeResults).toBe('100');
        expect(allUpWeight).toBe('9991.4');
        expect(remainingFuel).toBe('991.4');
        expect(fuelUsedLastLegResults).toBe('1');
        
        //17. Filling DIve altitude and click "Apply"
        await minimumViablePantherPage.moveTypeDropdownSelector('Dive');
        await minimumViablePantherPage.fillDiveAltitudeInput('50');
        await minimumViablePantherPage.page.waitForTimeout(500);
        await minimumViablePantherPage.clickDiveAltitudeButton();

        //18. Expecting results
        loadAircraftLegResults = await minimumViablePantherPage.aircraftLegResults();
        altitudeResults = await minimumViablePantherPage.aircraftAltitudeResults();
        allUpWeight = await minimumViablePantherPage.allUpWeightResults();
        remainingFuel = await minimumViablePantherPage.fuelRemainingResults();
        fuelUsedLastLegResults = await minimumViablePantherPage.fuelUsedLastLegResults();
        expect(loadAircraftLegResults).toBe('3');
        expect(altitudeResults).toBe('50');
        expect(allUpWeight).toBe('9991.4');
        expect(remainingFuel).toBe('991.4');
        expect(fuelUsedLastLegResults).toBe('0');

        //19. Clicking on "Restart" button
        await minimumViablePantherPage.clickRestartButton();
        await minimumViablePantherPage.page.waitForTimeout(500);

        const isVisible = await minimumViablePantherPage.verifyPantherOdm();
        expect(isVisible).toBe(true);
    });

}), 600000;