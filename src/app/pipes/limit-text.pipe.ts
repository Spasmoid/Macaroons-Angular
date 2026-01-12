import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'limitText'
})
export class LimitTextPipe implements PipeTransform {

  transform(value: string): string {
    if (value.length <= 95) return value;

    value = value.slice(0, 95);
    return value + '...'
  }

}
