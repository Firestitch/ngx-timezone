import { NgModule } from '@angular/core';

import { TimezoneAutocompleteComponent } from './components';
import { FsTimezonePipe } from './pipes';


// Kept for the apps and prebuilt libraries that import the module; it carries
// the standalone component and pipe.
@NgModule({
  imports: [
    TimezoneAutocompleteComponent,
    FsTimezonePipe,
  ],
  exports: [
    TimezoneAutocompleteComponent,
    FsTimezonePipe,
  ],
})
export class FsTimezoneModule {}
