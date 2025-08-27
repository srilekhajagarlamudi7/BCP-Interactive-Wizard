import { Component } from '@angular/core';
import { FormBuilder, FormGroup, FormArray, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { Output, EventEmitter } from '@angular/core';


@Component({
  selector: 'app-step2',
  templateUrl: './step2.component.html',
  styleUrls: ['./step2.component.scss']
})
export class Step2Component {
  step2Form: FormGroup;
  dependencyTypes = ['Upstream', 'IT', 'Equipment', 'External'];

  constructor(private fb: FormBuilder, private router: Router) {
    this.step2Form = this.fb.group({
      processes: this.fb.array([this.createProcess()])
    });
  }

  // Create one process block
  createProcess(): FormGroup {
    return this.fb.group({
      criticality: this.fb.group({
        unit: ['', Validators.required],
        value: ['', Validators.required]
      }),
      headcounts: this.fb.array([]),
      dependencies: this.fb.array([])
    });
  }

  // Access processes FormArray
  get processes(): FormArray {
    return this.step2Form.get('processes') as FormArray;
  }

  // Headcounts helpers
  getHeadcounts(processIndex: number): FormArray {
    return this.processes.at(processIndex).get('headcounts') as FormArray;
  }

  addHeadcount(processIndex: number) {
    this.getHeadcounts(processIndex).push(
      this.fb.group({
        site: ['', Validators.required],
        count: ['', Validators.required]
      })
    );
  }

  removeHeadcount(processIndex: number, hcIndex: number) {
    this.getHeadcounts(processIndex).removeAt(hcIndex);
  }

  // Dependencies helpers
  getDependencies(processIndex: number): FormArray {
    return this.processes.at(processIndex).get('dependencies') as FormArray;
  }

  addDependency(processIndex: number) {
    this.getDependencies(processIndex).push(
      this.fb.group({
        type: ['', Validators.required],
        name: ['', Validators.required]
      })
    );
  }

  removeDependency(processIndex: number, depIndex: number) {
    this.getDependencies(processIndex).removeAt(depIndex);
  }

  // Add a new process
  addProcess() {
    this.processes.push(this.createProcess());
  }

 
  
@Output() skip = new EventEmitter<void>();

skipStep() {
  this.skip.emit();
}

getFormData() {
  this.step2Form.markAllAsTouched();
  return this.step2Form.value;
}


}
