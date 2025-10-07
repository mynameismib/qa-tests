const { AppUrls } = require('../pages/urls');
class MinimumViablePanther {
    constructor(page) {
        this.page = page;
        this.pageTitle = page.locator('div', {hasText: 'Minimum Viable Panther'}).first();
        this.documentationBtn = page.locator('a:has-text("Documentation")');
        this.excercisesBtn = page.locator('a:has-text("Exercises")');
        this.buildsBtn = page.locator('a:has-text("Builds")');
        this.errorMessage = page.locator('#initErrorMsg');
        this.h2Identifier = page.locator('h2', {hasText: 'Equipment'});
        this.equipField = page.locator('#initialFuel');
        this.numMissleDropdown = page.locator('#numMissiles');
        this.numDumbBombDropdown = page.locator('#numDumbBomb');
        this.reconPodSelector = page.locator('#reconPod');
        this.loadBtn = page.locator('#setEquipmentButton');
        this.restartBtn = page.locator('#restartButton');
        this.aircraftLegInput = page.locator('#aircraftLeg');
        this.aircraftHeightInput = page.locator('#aircraftHeight');
        this.aircraftWeightInput = page.locator('#aircraftWeight');
        this.aircraftFuelRemainingInput = page.locator('#aircraftFuelRemaining');
        this.aircraftFuelLastLegInput = page.locator('#aircraftFuelLastLeg');     
        this.moveTypeDropdown = page.locator('#moveType');
        this.aircraftSpeedInput = page.locator('#aircraftSpeed');
        this.aircraftDistanceInput = page.locator('#aircraftDistance');
        this.applyCruiseButton = page.locator('#applyCruiseButton');
        this.climbAltitudeInput = page.locator('#climbAltitude');
        this.applyClimbButton = page.locator('#applyClimbButton');
        this.diveAltitudeInput = page.locator('#diveAltitude');
        this.applyDiveButton = page.locator('#applyDiveButton');
    }
// accessing the minimum viable panther page
    async goto() {
        await this.page.goto(AppUrls.BASE);
    }
// First three butons (documnetation, exercises, builds) methods:
    async clickOnDocumentation() {
        await this.documentationBtn.waitFor({ state: 'visible'});
        await this.documentationBtn.click();
    }

    async clickOnExercises() {
        await this.excercisesBtn.waitFor({ state: 'visible' });
        await this.excercisesBtn.click();
    }

    async clickOnBuilds(){
        await this.buildsBtn.waitFor({ state: 'visible'});
        await this.buildsBtn.click();
    }


// fill the initial value
    async initialFuel(value) {
        await this.equipField.fill(value)
    }

    async initialFuelResults() {
        return await this.equipField.inputValue();
    }
// selecting the number of missle
    async numberOfMissiles(optionValue) {
        await this.numMissleDropdown.scrollIntoViewIfNeeded();
        await this.numMissleDropdown.selectOption(optionValue);
    }
// selecting the number of bumb bombs
    async numberOfDumbBombs(optionValue) {
        await this.numDumbBombDropdown.scrollIntoViewIfNeeded();
        await this.numDumbBombDropdown.selectOption(optionValue);
    }
// checking the Recon Pod option
    async reconPod() {
        const isChecked = await this.reconPodSelector.isChecked();
        if (!isChecked) {
            await this.reconPodSelector.check();
        }
    }
// Clicling the load button
    async clickLoadBtn() {
        await this.loadBtn.waitFor({ state: 'visible'});
        await this.loadBtn.click();
    }
// aircraft leg methods
    async aircraftLegResults() {
        return await this.aircraftLegInput.inputValue();
    }

    async fillAircraftLegInput(value) {
        await this.aircraftLegInput.fill(value);
    }
// aircraft altitude methods
    async aircraftAltitudeResults() {
        return await this.aircraftHeightInput.inputValue();
    }

    async fillAircraftHeightInput(value) {
        await this.aircraftHeightInput.fill(value);
    }
// all up wheight methods
    async allUpWeightResults() {
        return await this.aircraftWeightInput.inputValue();
    }

    async fillAircraftWeightInput(value) {
        await this.aircraftWeightInput.fill(value);
    }
// remaining fuel methods 
    async fuelRemainingResults() {
        return await this.aircraftFuelRemainingInput.inputValue();
    }

    async fillAircraftFuelRemainingInput(value) {
        await this.aircraftFuelRemainingInput.fill(value);
    }
// fuel used last leg methods
    async fuelUsedLastLegResults() {
        return await this.aircraftFuelLastLegInput.inputValue();
    }

    async fillAircraftFuelLastLegInput(value) {
        await this.aircraftFuelLastLegInput.fill(value);
    }
// perform a... methods
    async moveTypeDropdownSelector(optionValue) {
        await this.moveTypeDropdown.selectOption(optionValue);
    }
// speed input methods
    async fillAircraftSpeedInput(value) {
        await this.aircraftSpeedInput.fill(value);
    }
// distance input methods 
    async fillAircraftDistanceInput(value) {
        await this.aircraftDistanceInput.fill(value);
    }
// click apply button
    async clickApplyCruiseButton(value) {
        await this.applyCruiseButton.waitFor({ state: 'visible'});
        await this.applyCruiseButton.click();
    }
// Climb fill methods
    async fillClimbAltitudeInput(value) {
        await this.climbAltitudeInput.fill(value);
    }
    async clickApplyClimbButton() {
        await this.applyClimbButton.waitFor({ state: 'visible'});
        await this.applyClimbButton.click();
    }
//Dive fill methods
    async fillDiveAltitudeInput(value) {
        await this.diveAltitudeInput.fill(value);
    }

    async clickDiveAltitudeButton() {
        await this.applyDiveButton.waitFor({ state: 'visible'});
        await this.applyDiveButton.click();
    }

// Restart button methods
    async clickRestartButton() {
        await this.restartBtn.waitFor({ state: 'visible'});
        await this.restartBtn.click();
    }
    
    async verifyPantherOdm(){
        return this.h2Identifier.isVisible();
    }
}

module.exports = { MinimumViablePanther };