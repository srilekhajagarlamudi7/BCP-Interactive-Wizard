import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

import { Step1Component } from './wizard/step1/step1.component';
import { Step2Component } from './wizard/step2/step2.component';
import { Step3Component } from './wizard/step3/step3.component';
import { Step4Component } from './wizard/step4/step4.component';
import { WizardComponent } from './bcp-wizard/bcp-wizard.component';

const routes: Routes = [
  { path: '', redirectTo: 'wizard/step1', pathMatch: 'full' },
  {
    path: 'wizard',
    component: WizardComponent,
    children: [
      { path: 'step1', component: Step1Component },
      { path: 'step2', component: Step2Component },
      { path: 'step3', component: Step3Component },
      { path: 'step4', component: Step4Component }
    ]
  }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule {}
