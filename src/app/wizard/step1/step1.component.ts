import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators, FormArray } from '@angular/forms';

@Component({
  selector: 'app-step1',
  templateUrl: './step1.component.html',
  styleUrls: ['./step1.component.scss']
})
export class Step1Component {
  step1Form: FormGroup;

  availableSites: string[] = [
    'New York Office',
    'London Office',
    'Singapore Office',
    'Bangalore Office'
  ];

  constructor(private fb: FormBuilder) {
    this.step1Form = this.fb.group({
      bcpName: ['', Validators.required],
      businessUnit: [''],
      subBusinessUnit: [''],
      serviceName: ['', Validators.required],
      description: [''],
      processes: this.fb.array([this.createProcess()])
    });
  }

  get processes(): FormArray {
    return this.step1Form.get('processes') as FormArray;
  }

  createProcess(): FormGroup {
    return this.fb.group({
      name: [''],
      sites: [[]],
      ownerPrimary: [''],
      ownerBackup: ['']
    });
  }

  addProcess() {
    this.processes.push(this.createProcess());
  }

  removeProcess(index: number) {
    this.processes.removeAt(index);
  }

  asFormGroup(control: any): FormGroup {
    return control as FormGroup;
  }

  isValid(): boolean {
    this.step1Form.markAllAsTouched();
    return this.step1Form.valid;
  }

  getFormData() {
    this.step1Form.markAllAsTouched();
    return this.step1Form.value;
  }

  
}
