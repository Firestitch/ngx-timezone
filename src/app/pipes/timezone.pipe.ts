import { Pipe, PipeTransform, inject } from '@angular/core';

import { FsTimezone } from '../services';


@Pipe({
    name: 'fsTimezone',
    standalone: true
})
export class FsTimezonePipe implements PipeTransform {
  private _timezone = inject(FsTimezone);


  public transform(identifier: string): string {
    return this._timezone.getTimezone(identifier)?.description || '';
  }
}
