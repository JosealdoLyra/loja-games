import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CadatroProdutoComponent } from './cadatro-produto.component';

describe('CadatroProdutoComponent', () => {
  let component: CadatroProdutoComponent;
  let fixture: ComponentFixture<CadatroProdutoComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ CadatroProdutoComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CadatroProdutoComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
