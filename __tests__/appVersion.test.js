// The app version is written in four places, and a native build needs all of
// them bumped together. EAS builds the `version` in app.config.js, and the OTA
// runtime follows it (`runtimeVersion: { policy: "appVersion" }`), while
// package.json and both version fields in package-lock.json carry the same
// number (CLAUDE.md, "OTA vs. Native Changes"). A half-done bump leaves the repo
// claiming one version while the build ships another.
import appConfig from '../app.config';
import pkg from '../package.json';
import lock from '../package-lock.json';

test('app.config.js, package.json and package-lock.json name the same version', () => {
  const { version } = appConfig({ config: {} }).expo;
  expect(version).toMatch(/^\d+\.\d+\.\d+$/);
  expect({
    'package.json': pkg.version,
    'package-lock.json': lock.version,
    'package-lock.json packages[""]': lock.packages[''].version,
  }).toEqual({
    'package.json': version,
    'package-lock.json': version,
    'package-lock.json packages[""]': version,
  });
});
