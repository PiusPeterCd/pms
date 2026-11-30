# Pms

This project was generated with [Angular CLI](https://github.com/angular/angular-cli) version 17.1.0.

## Development server

Run `ng serve` for a dev server. Navigate to `http://localhost:4200/`. The application will automatically reload if you change any of the source files.

## Code scaffolding

Run `ng generate component component-name` to generate a new component. You can also use `ng generate directive|pipe|service|class|guard|interface|enum|module`.

## Build

Run `ng build` to build the project. The build artifacts will be stored in the `dist/` directory.

## Persistent data

The Node server stores mutable parish data outside the application folder. On Windows, the default location is `%LOCALAPPDATA%\PMS\data`. Set `PMS_DATA_DIR` to use a different persistent location.

On first start, the server copies `units.json`, `family.json`, `members.json`, and `parish.json` from the directory containing `server.js` into the data directory. Existing files are never replaced, so app updates do not overwrite saved data. Keep those seed JSON files with the packaged server for new installations, and back up the persistent data directory separately. `PMS_SEED_DATA_DIR` can point to a different directory containing the seed files.

## Package for Windows

Run `npm run package:win` to create the Windows x64 installer at `release-installer/Carmel-Connect-Setup-0.0.0.exe`. It installs Carmel Connect, opens the app in the default browser, and leaves the local server available from the system tray until you choose **Exit**. The installer is unsigned, so Windows may show a security warning.

## Running unit tests

Run `ng test` to execute the unit tests via [Karma](https://karma-runner.github.io).

## Running end-to-end tests

Run `ng e2e` to execute the end-to-end tests via a platform of your choice. To use this command, you need to first add a package that implements end-to-end testing capabilities.

## Further help

To get more help on the Angular CLI use `ng help` or go check out the [Angular CLI Overview and Command Reference](https://angular.io/cli) page.
