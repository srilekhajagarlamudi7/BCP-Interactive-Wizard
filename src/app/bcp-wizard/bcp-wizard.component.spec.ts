import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BcpWizardComponent } from './bcp-wizard.component';

describe('BcpWizardComponent', () => {
  let component: BcpWizardComponent;
  let fixture: ComponentFixture<BcpWizardComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [BcpWizardComponent]
    });
    fixture = TestBed.createComponent(BcpWizardComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
