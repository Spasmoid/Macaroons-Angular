import {Directive, ElementRef, HostBinding, HostListener, Input, Renderer2} from '@angular/core';

@Directive({
  selector: '[Button]'
})
export class ButtonDirective {

  @Input() defaultColor: string = '#d7475c';
  @Input() onHoverColor: string = '#71081d';

  constructor(private elementRef: ElementRef, private rend: Renderer2) { }

  @HostBinding('style.backgroundColor')
  public _backgroundColor: string = '';

  @HostListener('mouseenter')
  onEnter() {
    this._backgroundColor = this.onHoverColor;
  }

  @HostListener('mouseleave')
  onLeave() {
    this._backgroundColor = this.defaultColor;
  }

  ngOnInit() {
    this._backgroundColor = this.defaultColor;
  }
}
