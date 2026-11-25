import { ChangeDetectionStrategy, Component, EventEmitter, Input, Output, inject, signal } from '@angular/core';
import { ControlValueAccessor, NG_VALUE_ACCESSOR, FormsModule } from '@angular/forms';

import { guid } from '@firestitch/common';

import { Observable, of } from 'rxjs';

import { FsTimezone } from '../../services';
import { FsAutocompleteModule } from '@firestitch/autocomplete';


@Component({
    selector: 'fs-timezone-autocomplete',
    templateUrl: './timezone-autocomplete.component.html',
    styleUrls: ['./timezone-autocomplete.component.scss'],
    providers: [{
            provide: NG_VALUE_ACCESSOR,
            useExisting: TimezoneAutocompleteComponent,
            multi: true,
        }],
    changeDetection: ChangeDetectionStrategy.OnPush,
    standalone: true,
    imports: [FsAutocompleteModule, FormsModule],
})
export class TimezoneAutocompleteComponent implements ControlValueAccessor {
  private _timezoneService = inject(FsTimezone);


  @Input() public placeholder = 'Timezone';
  @Input() public required = false;
  @Input() public disabled = false;

  @Input() public browserDefault = false;
  @Output() public timezoneChange = new EventEmitter<string>();

  public timezone = signal<{ identifier: string, description: string }>(null);
  public timezones = signal<{ identifier: string, description: string }[]>([]);
  public name = guid();

  public onChange: (value) => void;
  public onTouch: (value) => void;

  constructor() {
    this.timezones.set(this._timezoneService.timezones);
  }

  // A saved zone the list lacks (US/Eastern, Etc/GMT+5) shows as itself and
  // is listed first, so it keeps its value and can be picked again after
  // typing something else.
  public writeValue(value: string): void {
    const timezones = this._timezoneService.timezones;
    const timezone = this._timezoneService.getTimezone(value);

    this.timezone.set(timezone);
    this.timezones.set(
      !timezone || timezones.some((item) => item.identifier === timezone.identifier)
        ? timezones
        : [timezone, ...timezones],
    );
  }

  public registerOnChange(fn: any): void {
    this.onChange = fn;
  }

  public registerOnTouched(fn: any): void {
    this.onTouch = fn;
  }

  public setDisabledState?(isDisabled: boolean): void {
    //
  }

  public fetch = (keyword: string): Observable<any> => {
    keyword = keyword.toLowerCase();
    const timezones = this.timezones()
      .filter((timezone) => {
        return !keyword || timezone.description.toLocaleLowerCase().indexOf(keyword) !== -1;
      });

    return of(timezones);
  };

  public displayWith = (timezone) => {
    if(!timezone) {
      return '';
    }
   
    return timezone?.description;
  };


  public change(value): void {
    this.timezone.set(value);
    this.onChange(value?.identifier || null);
  }

  public opened(): void {
    if(!this.timezone()) {
      const el = document
        .querySelector(`.timezone-autocomplete .timezone-autocomplete-option[data-attr="${this._timezoneService.timezone}"]`);
        
      el?.scrollIntoView({ block:'center' });
    }
  }

}
