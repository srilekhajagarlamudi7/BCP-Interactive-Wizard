import { ReactiveFormsModule, FormsModule } from '@angular/forms';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatSelectModule } from '@angular/material/select';
import { MatIconModule } from '@angular/material/icon';
import { BrowserModule } from '@angular/platform-browser';
import { NgModule } from '@angular/core';
import { WizardComponent } from './bcp-wizard/bcp-wizard.component';
import { Step1Component } from './wizard/step1/step1.component';
import { Step2Component } from './wizard/step2/step2.component';
import { Step3Component } from './wizard/step3/step3.component';
import { Step4Component } from './wizard/step4/step4.component';
import { RouterModule } from '@angular/router';
import { AppComponent } from './app.component';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations'; // 👈 add this


@NgModule({
  imports: [
    BrowserModule,
    ReactiveFormsModule,
    FormsModule,
    MatInputModule,
    MatButtonModule,
    MatSelectModule,
    MatIconModule,
    BrowserAnimationsModule,

    RouterModule.forRoot([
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
    ])   
  ],
  declarations: [
    AppComponent,        // 👈 Add this
    WizardComponent,
    Step1Component,
    Step2Component,
    Step3Component,
    Step4Component
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule {}
