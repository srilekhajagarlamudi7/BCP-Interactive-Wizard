import { Component } from '@angular/core';
import { FormBuilder, FormGroup } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'app-step4',
  templateUrl: './step4.component.html',
  styleUrls: ['./step4.component.scss']
})
export class Step4Component {
  step4Form: FormGroup;

  constructor(private fb: FormBuilder, private router: Router) {
    this.step4Form = this.fb.group({
      risks: [''] // Optional text area
    });
  }

  // Called by wizard navigation
  isValid(): boolean {
    return true; // always valid because it's optional
  }

  skipStep() {
    // Move to the "finish" or summary, depending on your wizard
    // Here we can assume a method in parent component will handle finish
    console.log('Step 4 skipped');
  }

  getFormData() {
  this.step4Form.markAllAsTouched();
  return this.step4Form.value;
}

}
