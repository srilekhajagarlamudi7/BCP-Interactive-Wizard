import { Component, ViewChild, AfterViewInit } from '@angular/core';
import { Step1Component } from '../wizard/step1/step1.component';
import { Step2Component } from '../wizard/step2/step2.component';
import { Step3Component } from '../wizard/step3/step3.component';
import { Step4Component } from '../wizard/step4/step4.component';

@Component({
  selector: 'app-wizard',
  templateUrl: './bcp-wizard.component.html',
  styleUrls: ['./bcp-wizard.component.scss']
})
export class WizardComponent implements AfterViewInit {
  currentStep = 1;
  totalSteps = 4;

  wizardSummary: any = {};

  @ViewChild(Step1Component) step1Comp!: Step1Component;
  @ViewChild(Step2Component) step2Comp!: Step2Component;
  @ViewChild(Step3Component) step3Comp!: Step3Component;
  @ViewChild(Step4Component) step4Comp!: Step4Component;

  ngAfterViewInit() {}

  // Navigate next
  nextStep() {
    let valid = true;

    switch (this.currentStep) {
      case 1:
        valid = this.step1Comp.isValid();
        if (valid) this.wizardSummary['BCP Details'] = this.step1Comp.getFormData();
        break;
      // case 2:
      //   valid = this.step2Comp.isValid();
      //   if (valid) this.wizardSummary['Business Impact Analysis'] = this.step2Comp.getFormData();
      //   break;
      case 3:
        valid = this.step3Comp.isValid();
        if (valid) this.wizardSummary['Communication Details'] = this.step3Comp.getFormData();
        break;
      case 4:
        valid = this.step4Comp.isValid();
        if (valid) this.wizardSummary['Risks'] = this.step4Comp.getFormData();
        break;
    }

    if (!valid) return;

    if (this.currentStep < this.totalSteps) {
      this.currentStep++;
    } else {
      this.finishWizard();
    }
  }

  // Navigate previous
  prevStep() {
    if (this.currentStep > 1) this.currentStep--;
  }

  // Skip step
  skipStep() {
    if (this.currentStep < this.totalSteps) this.currentStep++;
  }

  goToStep(step: number) {
    if (step >= 1 && step <= this.totalSteps) this.currentStep = step;
  }

  // Finish wizard
  wizardFinishedMessage: string = '';  // Add this



finishWizard() {
  // Set the message instead of alert
  this.wizardFinishedMessage = 'All details saved successfully!';
  this.currentStep = 5; // show summary
}

}
