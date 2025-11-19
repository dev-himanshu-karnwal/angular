import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'sort',
  standalone: true,
  pure: false,
})
export class SortPipe implements PipeTransform {
  transform(value: string[] | number[], direction: 'asc' | 'desc' = 'asc') {
    const sorted = value
      .slice(0)
      .map((val) => +val)
      .sort((a, b) => {
        return (a < b ? -1 : 1) * (direction === 'asc' ? 1 : -1);
      });

    return sorted;
  }
}
