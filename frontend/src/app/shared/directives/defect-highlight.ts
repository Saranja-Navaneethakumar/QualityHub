import { Directive, ElementRef, Renderer2, inject, input } from '@angular/core';
import { DefectSeverity } from '../../core/models/defect.model';

@Directive({
  selector: '[appDefectHighlight]',
  host:{
    '(mouseenter)': 'onMouseEnter()',
    '(mouseleave)': 'onMouseLeave()'
  }
})
export class DefectHighlight {
  private readonly element = inject(ElementRef);

  private readonly renderer = inject(Renderer2);

  readonly severity = input.required<DefectSeverity>({
    alias: 'appDefectHighlight'
  });

  private readonly severityColors:
    Record<DefectSeverity, string> = {
      Critical: '#fee2e2',
      High: '#ffedd5',
      Medium: '#fef3c7',
      Low: '#dcfce7'
    };

  protected onMouseEnter():void {
    const color = this.severityColors[this.severity()];
    this.renderer.setStyle(
      this.element.nativeElement,
      'background-color',
      color
    );
  }

  protected onMouseLeave():void {
    this.renderer.removeStyle(
      this.element.nativeElement,
      'background-color'
    );
  }

}
