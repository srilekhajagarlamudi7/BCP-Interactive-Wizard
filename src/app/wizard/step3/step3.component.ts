import { Component } from '@angular/core';
import { FormBuilder, FormGroup, FormArray, Validators } from '@angular/forms';

@Component({
  selector: 'app-step3',
  templateUrl: './step3.component.html',
  styleUrls: ['./step3.component.scss']
})
export class Step3Component {
  step3Form: FormGroup;

  constructor(private fb: FormBuilder) {
    this.step3Form = this.fb.group({
      notifications: this.fb.array([this.createNotification()])
    });
  }

  get notifications(): FormArray {
    return this.step3Form.get('notifications') as FormArray;
  }

  createNotification(): FormGroup {
    return this.fb.group({
      name: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]]
    });
  }

  addNotification() {
    this.notifications.push(this.createNotification());
  }

  removeNotification(index: number) {
    this.notifications.removeAt(index);
  }

  asFormGroup(control: any): FormGroup {
    return control as FormGroup;
  }

  isValid(): boolean {
    this.step3Form.markAllAsTouched();
    return this.step3Form.valid;
  }

  getFormData() {
  this.step3Form.markAllAsTouched();
  return this.step3Form.value;
}

}
