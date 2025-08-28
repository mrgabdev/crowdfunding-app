import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ModalRewardComponent } from './modal-reward.component';

describe('ModalRewardComponent', () => {
  let component: ModalRewardComponent;
  let fixture: ComponentFixture<ModalRewardComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ModalRewardComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ModalRewardComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
