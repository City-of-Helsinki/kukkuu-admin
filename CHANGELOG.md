# Change Log

## [5.1.0](https://github.com/City-of-Helsinki/kukkuu-admin/compare/kukkuu-admin-v5.0.0...kukkuu-admin-v5.1.0) (2026-12-12)


### Features

* **events:** Add cursor pagination to events and event groups list ([deb5c05](https://github.com/City-of-Helsinki/kukkuu-admin/commit/deb5c059c22407d9b05442858f30aca54b2095ad))

## [5.0.0](https://github.com/City-of-Helsinki/kukkuu-admin/compare/kukkuu-admin-v4.5.2...kukkuu-admin-v5.0.0) (2026-12-09)


### ⚠ BREAKING CHANGES

* **events:** Requires kukkuu backend with theme path support (City-of-Helsinki/kukkuu#654), as events are created and copied with themePathIds.
* **events:** Requires kukkuu backend with registrationOpensAt support (City-of-Helsinki/kukkuu#640). Publishing an event or event group fails against older backends.

### Features

* **accessibilities:** Load accessibilities from API ([cd73f91](https://github.com/City-of-Helsinki/kukkuu-admin/commit/cd73f91f040e3372e8289817a120018b3ebef1a7))
* **auth:** Require organisation membership for event organisers ([2e8dc41](https://github.com/City-of-Helsinki/kukkuu-admin/commit/2e8dc41e5bc65515ea955ab6e03e265fec9c87f0))
* **events:** Add copy event and event group functionality ([06221c0](https://github.com/City-of-Helsinki/kukkuu-admin/commit/06221c0b81cf50aa8fe75a85feecb686341a190c))
* **events:** Add occurrence notice to event form ([dbc4056](https://github.com/City-of-Helsinki/kukkuu-admin/commit/dbc4056e84ea9c80db77d3e101b8e96be4d48d9a))
* **events:** Add occurrences tab to external events ([550275e](https://github.com/City-of-Helsinki/kukkuu-admin/commit/550275e5242eac80acee750f56d461a0b339823f))
* **events:** Add organisation filtering and fields ([3b5213b](https://github.com/City-of-Helsinki/kukkuu-admin/commit/3b5213b6c5801cc47b4e3ed2206e21310d62497b))
* **events:** Add registration opening time to publishing ([44b1356](https://github.com/City-of-Helsinki/kukkuu-admin/commit/44b135673130d5bec7ea455e83db49e4ac38e92e))
* **events:** Add visual separator and helper texts for copy targets ([06221c0](https://github.com/City-of-Helsinki/kukkuu-admin/commit/06221c0b81cf50aa8fe75a85feecb686341a190c))
* **events:** Select theme paths in event form ([a2124d3](https://github.com/City-of-Helsinki/kukkuu-admin/commit/a2124d3701fe1f595f930003e69b666ad7286f69))
* **events:** Show if occurrence has accessibilities in list ([d01825e](https://github.com/City-of-Helsinki/kukkuu-admin/commit/d01825e4670d9e12d4c5f664eb04061b6df5f38b))
* **events:** Show theme paths on event details ([0fa041b](https://github.com/City-of-Helsinki/kukkuu-admin/commit/0fa041b90d08eba56bdace7f2bc91d567376dc3d))
* **events:** Validate that events cannot be added to past on creation ([39d4f13](https://github.com/City-of-Helsinki/kukkuu-admin/commit/39d4f13232bd6e82d7ece86d40478dbc18b5cea1))
* **occurrences:** Add languages resource and OccurrenceLanguageInput ([863e64a](https://github.com/City-of-Helsinki/kukkuu-admin/commit/863e64a31d846aa8a3960469eb976e982ca901b8))
* **occurrences:** Add multi-seat arrival controls and summary metrics ([41a93d4](https://github.com/City-of-Helsinki/kukkuu-admin/commit/41a93d4f223162b484c472c7443113d5b5546751))
* **occurrences:** Display seat count and per-enrolment total seats ([f482c94](https://github.com/City-of-Helsinki/kukkuu-admin/commit/f482c946e6c1fcccd1cb4f9043029095cf91d1d8))
* **occurrences:** Require languages on occurrence create and edit ([30e0030](https://github.com/City-of-Helsinki/kukkuu-admin/commit/30e0030ffd0dfdc054eb47b052c2395a6b52f1f3))
* **occurrences:** Select accessibilities in occurrence form ([f40fccf](https://github.com/City-of-Helsinki/kukkuu-admin/commit/f40fccfd99061dc6e788f63d73940c7cb94e9c5f))
* **occurrences:** Show accessibilities on occurrence details ([3bb9ffd](https://github.com/City-of-Helsinki/kukkuu-admin/commit/3bb9ffdf0926729f24c8912173407ce3004c98f8))
* **projects:** Add context mismatch prevention guard ([fa98981](https://github.com/City-of-Helsinki/kukkuu-admin/commit/fa989816eea021ce04e90c737ee2b9f70b80a44c))
* **theme-paths:** Load theme paths from API ([e0b2444](https://github.com/City-of-Helsinki/kukkuu-admin/commit/e0b24448ae9ca2ed48a2ea8946f6329d42305471))


### Bug Fixes

* **a11y:** Improve stepper, arrived-count, and child link a11y ([57fa9bb](https://github.com/City-of-Helsinki/kukkuu-admin/commit/57fa9bb1f60353f49f632d80bd6fdf8b0af91a7a)), closes [#447](https://github.com/City-of-Helsinki/kukkuu-admin/issues/447)
* Address PR review findings across auth, forms, copy, and docs ([7b7f25b](https://github.com/City-of-Helsinki/kukkuu-admin/commit/7b7f25b5ca906b10d58882bc8ab2e575c4ff06d4))
* **auth:** Rely on isSystemAdmin or isEventOrganiser ([ef93cd3](https://github.com/City-of-Helsinki/kukkuu-admin/commit/ef93cd38b2854a39b8d98e6ad6893e98e3e036f4))
* **auth:** Version cached permissions to revalidate rules ([beedb3f](https://github.com/City-of-Helsinki/kukkuu-admin/commit/beedb3fc281f5dcf54efb1e3ac9c871585607e06))
* **components:** Enforce required validation in DateTimeTextField ([00dee5e](https://github.com/City-of-Helsinki/kukkuu-admin/commit/00dee5ecc7d29caca969d82ae38f6ac1d6965d5d)), closes [#447](https://github.com/City-of-Helsinki/kukkuu-admin/issues/447)
* **components:** Use explicit AppConfig.timezone in PublishDialog ([8ee1c38](https://github.com/City-of-Helsinki/kukkuu-admin/commit/8ee1c38bfd181aec35e93c241199a6855833ccc7)), closes [#447](https://github.com/City-of-Helsinki/kukkuu-admin/issues/447)
* **csp:** Allow localhost and 127.0.0.1 in development CSP ([e0b5ae5](https://github.com/City-of-Helsinki/kukkuu-admin/commit/e0b5ae5530d4d8691b3e838e5852bbe325890f37))
* **e2e:** Align test JWT issuer with backend and fix list locator ([32867a6](https://github.com/City-of-Helsinki/kukkuu-admin/commit/32867a6d2eed313df5777bbca35d8f74c437af8d))
* **e2e:** Prevent timeouts and race conditions on remote API ([0b9cae3](https://github.com/City-of-Helsinki/kukkuu-admin/commit/0b9cae378055e471b5ea823953cb88d3b6d49f8e))
* **events:** Add translated labels to CopyTargetFields selects ([99ddf19](https://github.com/City-of-Helsinki/kukkuu-admin/commit/99ddf19753303826ac83dfa97011c3a97e7edeba)), closes [#447](https://github.com/City-of-Helsinki/kukkuu-admin/issues/447)
* **events:** Align event show action buttons and ready toggle ([0232843](https://github.com/City-of-Helsinki/kukkuu-admin/commit/023284316a801b4fc3fa6cd3a60788e79e18fe6f))
* **events:** Enforce external ticket system URL validation ([1dc30f3](https://github.com/City-of-Helsinki/kukkuu-admin/commit/1dc30f3dd771e2399e29334f6f757ebf3c1d4482))
* **events:** Enforce form-level validations in event forms ([2486b14](https://github.com/City-of-Helsinki/kukkuu-admin/commit/2486b14f650d7856c161516166a21243fb4146bf))
* **events:** Keep the preselected organisation in the event form ([a17332b](https://github.com/City-of-Helsinki/kukkuu-admin/commit/a17332be5f6fd39accf5316d98150261824fb952))
* **events:** Preserve ticket system url and end time on event update ([28bb0b9](https://github.com/City-of-Helsinki/kukkuu-admin/commit/28bb0b9a9166ff1f7dfebb1b942c445cd61c2d8a))
* **events:** Require an organisation in the event form validation ([0487753](https://github.com/City-of-Helsinki/kukkuu-admin/commit/04877537b94319a4d3398bf4cd84e98d26b99558))
* **events:** Require https URLs and simplify validateEvent ([c91cd5a](https://github.com/City-of-Helsinki/kukkuu-admin/commit/c91cd5abbf44535b6ffe18e1ae4107b283bfcc9c))
* **events:** Use adminOnly filter and handle permission denied ([914caa1](https://github.com/City-of-Helsinki/kukkuu-admin/commit/914caa1704c6ffdb052d605157fe119a2016e796))
* **i18n:** Add missing ProjectContextGuard error translations ([02a43a2](https://github.com/City-of-Helsinki/kukkuu-admin/commit/02a43a26a78234223c0cb2c300b072b86e971b0d))
* **occurrences:** Link enrolment row to child details if permitted ([499f044](https://github.com/City-of-Helsinki/kukkuu-admin/commit/499f044da905c440fc571868eec812dbd91c0ed7))
* **occurrences:** Scope venue reference to active project ([b559f7e](https://github.com/City-of-Helsinki/kukkuu-admin/commit/b559f7e900a15c813aaf428a881a460b5e34e657))
* **occurrences:** Wrap OccurrenceEdit in ProjectContextGuard ([7904e0f](https://github.com/City-of-Helsinki/kukkuu-admin/commit/7904e0faba6f45ef20fc8702cfacee999635457e))


### Documentation

* Add AGENTS.md and link it from README ([fdad718](https://github.com/City-of-Helsinki/kukkuu-admin/commit/fdad7187403d80c308fd3bb76efd0502e05fb4d9))
* **auth:** Document event organiser authorization in README ([8e026c2](https://github.com/City-of-Helsinki/kukkuu-admin/commit/8e026c2d33487992126667e688c32362f19f7943))

## [4.5.2](https://github.com/City-of-Helsinki/kukkuu-admin/compare/kukkuu-admin-v4.5.1...kukkuu-admin-v4.5.2) (2026-11-26)


### Bug Fixes

* **auth:** Retry signout without revocation and swallow network errors ([7f48df3](https://github.com/City-of-Helsinki/kukkuu-admin/commit/7f48df3bdb63df93cfc4f00ecaf9ebf4665af266))

## [4.5.1](https://github.com/City-of-Helsinki/kukkuu-admin/compare/kukkuu-admin-v4.5.0...kukkuu-admin-v4.5.1) (2026-11-13)


### Bug Fixes

* Add missing runtime environment variables ([88421c5](https://github.com/City-of-Helsinki/kukkuu-admin/commit/88421c54fc325a0352c259539d73800e9ca082dd))
* Dependabot alerts ([62a472d](https://github.com/City-of-Helsinki/kukkuu-admin/commit/62a472dbb5200a8716c25861344e21b3d25752ac))
* Move CSP to nginx headers and allow Sentry ingestion ([25138ac](https://github.com/City-of-Helsinki/kukkuu-admin/commit/25138ac320c7f5c9bdc512e2430fccc4bcd238ae))
* Sonar reliability fixes ([24869fd](https://github.com/City-of-Helsinki/kukkuu-admin/commit/24869fd5ba9c35f17e4c0efa898ea956f52109dc))
* Update env-config.js script version to v2 ([9bf3154](https://github.com/City-of-Helsinki/kukkuu-admin/commit/9bf3154adbef2ec00432f5bcf2115cde02837e73))


### Dependencies

* Bump follow-redirects from 1.16.1 to 1.16.2 ([942577e](https://github.com/City-of-Helsinki/kukkuu-admin/commit/942577e02bd32007d309642ff2ffbc8b1c595014))

## [4.5.0](https://github.com/City-of-Helsinki/kukkuu-admin/compare/kukkuu-admin-v4.4.3...kukkuu-admin-v4.5.0) (2026-11-04)


### Features

* Generate third-party license notices at build time ([#425](https://github.com/City-of-Helsinki/kukkuu-admin/issues/425)) ([7bab961](https://github.com/City-of-Helsinki/kukkuu-admin/commit/7bab9612807a0dbaf082b491975c4eb4cbe6b9a0))


### Bug Fixes

* Use latest Node.js 24 LTS and pnpm 11.28.7 ([#431](https://github.com/City-of-Helsinki/kukkuu-admin/issues/431)) ([de36eab](https://github.com/City-of-Helsinki/kukkuu-admin/commit/de36eab7ac809e5f1e91322ce9b7cca6d25c15b4))


### Dependencies

* Deps bumps ([a3e1d22](https://github.com/City-of-Helsinki/kukkuu-admin/commit/a3e1d22f6675cff6d330f2d5598f4c82298f030d))

## [4.4.3](https://github.com/City-of-Helsinki/kukkuu-admin/compare/kukkuu-admin-v4.4.2...kukkuu-admin-v4.4.3) (2026-10-14)


### Dependencies

* Bump axios from 1.18.1 to 1.20.0 ([1abcb82](https://github.com/City-of-Helsinki/kukkuu-admin/commit/1abcb82e5859ac816032f7e36d04ebc92c9c6ddc))

## [4.4.2](https://github.com/City-of-Helsinki/kukkuu-admin/compare/kukkuu-admin-v4.4.1...kukkuu-admin-v4.4.2) (2026-09-16)


### Bug Fixes

* Dependabot alerts ([acec066](https://github.com/City-of-Helsinki/kukkuu-admin/commit/acec0662760d1c7c89ab0517051a6d339ea644c4))
* Vitest upgrade conflicts Refs: RATY-357 ([e1f04cc](https://github.com/City-of-Helsinki/kukkuu-admin/commit/e1f04cc9616206e8f6e2b843ce6005d64715b3ce))


### Dependencies

* Bump vitest from 4.1.10 to 4.1.11 ([333bd25](https://github.com/City-of-Helsinki/kukkuu-admin/commit/333bd2589df5cceec4f0f8bec57faf6662699b1c))

## [4.4.1](https://github.com/City-of-Helsinki/kukkuu-admin/compare/kukkuu-admin-v4.4.0...kukkuu-admin-v4.4.1) (2026-09-14)


### Bug Fixes

* Report password import failures and drop false success notice ([64df00d](https://github.com/City-of-Helsinki/kukkuu-admin/commit/64df00dab05536377f40960b3c38ec6f8c2d665c))
* Sonar maintainability findings in venue title and event form ([d69d03c](https://github.com/City-of-Helsinki/kukkuu-admin/commit/d69d03c40a586753eb45e432099e6b728832680d))

## [4.4.0](https://github.com/City-of-Helsinki/kukkuu-admin/compare/kukkuu-admin-v4.3.0...kukkuu-admin-v4.4.0) (2026-08-26)


### Features

* React 19 and dependencies update ([ce6a425](https://github.com/City-of-Helsinki/kukkuu-admin/commit/ce6a4250411ea3d282d0e75288b9e3915c3a8f35))


### Bug Fixes

* Add generated test results to eslintignore ([df51964](https://github.com/City-of-Helsinki/kukkuu-admin/commit/df51964eaf757394e0c3eca9d800b694514c839e))
* Clean unused dependencies ([a63b67d](https://github.com/City-of-Helsinki/kukkuu-admin/commit/a63b67de15b3b6928a22dda96f014c63f58ee166))
* Resolve e2e flakiness, PR review findings, and edit crash ([2adb0a9](https://github.com/City-of-Helsinki/kukkuu-admin/commit/2adb0a99fa18b6d74b873669ff331c696dd0cbad))
* Sonar reliability fixes ([bd6b369](https://github.com/City-of-Helsinki/kukkuu-admin/commit/bd6b3699931e23762a6e35852262e239963ecb1f))


### Dependencies

* Add testing-library/dom Refs: KK-1543 ([c8d062b](https://github.com/City-of-Helsinki/kukkuu-admin/commit/c8d062b6a7c1d9bba415ec99f6a54357b2ef053e))
* Bump @babel/core from 7.29.0 to 7.29.7 ([946bda7](https://github.com/City-of-Helsinki/kukkuu-admin/commit/946bda7a33b61decc3a63bf2d12b2a18487b2acc))
* Bump apollo/client Refs: KK-1543 ([5359432](https://github.com/City-of-Helsinki/kukkuu-admin/commit/53594321108f15ee0da9589f0e091366d94e946d))
* Bump axios from 1.16.1 to 1.18.0 ([e1667d5](https://github.com/City-of-Helsinki/kukkuu-admin/commit/e1667d5bd182d5673623334ec075c68678246842))
* Bump form-data from 4.0.5 to 4.0.6 ([04369f9](https://github.com/City-of-Helsinki/kukkuu-admin/commit/04369f99eac14e2e749612dac57f2277de35e182))
* Bump immutable from 5.1.5 to 5.1.9 ([2a2a443](https://github.com/City-of-Helsinki/kukkuu-admin/commit/2a2a4430c70e375446411c2256c9366fcf9f4faa))
* Bump vite from 8.0.13 to 8.0.16 ([49140a8](https://github.com/City-of-Helsinki/kukkuu-admin/commit/49140a8a5a01d9391d7fd381b2659271f0277340))
* Dompurify resolution, MessageForm ts fix Refs: KK-1543 ([ac3bac3](https://github.com/City-of-Helsinki/kukkuu-admin/commit/ac3bac30f8165b5a6601a4a80f8bcdb6aca16ac5))
* Drop unnecessary dependencies Refs: KK-1543 ([cce98cd](https://github.com/City-of-Helsinki/kukkuu-admin/commit/cce98cde6a43921a9d4e957c8214f53b85216435))
* Mui v5to v6, drop mui/lab Refs: KK-1543 ([0c22688](https://github.com/City-of-Helsinki/kukkuu-admin/commit/0c226888082a11aef1c8f3e23d3c72579eb623e2))
* Upgrade ra packages Refs: KK-1543 ([9eb9506](https://github.com/City-of-Helsinki/kukkuu-admin/commit/9eb9506c0933a46f9abbd209029cff4185e687ef))
* Upgrade testing-library/react Refs: KK-1543 ([04a0208](https://github.com/City-of-Helsinki/kukkuu-admin/commit/04a02089e7ee35721fec685917f1ddb636d2751a))


### Reverts

* Migrate kukkuu admin yarn to pnpm ([ebb4f08](https://github.com/City-of-Helsinki/kukkuu-admin/commit/ebb4f08279d24654d6eec52f12c632200fc97d61))


### Documentation

* Documentation cleanup Refs: KK-1543 ([859fcaf](https://github.com/City-of-Helsinki/kukkuu-admin/commit/859fcaf2de27f7a71755b9157d28a1c4adc72b53))

## [4.3.0](https://github.com/City-of-Helsinki/kukkuu-admin/compare/kukkuu-admin-v4.2.7...kukkuu-admin-v4.3.0) (2026-06-11)

### Features

- Migrate kukkuu admin yarn to pnpm ([f5e2734](https://github.com/City-of-Helsinki/kukkuu-admin/commit/f5e273498b070051842dcbefa23806d44af68496))

## [4.2.7](https://github.com/City-of-Helsinki/kukkuu-admin/compare/kukkuu-admin-v4.2.6...kukkuu-admin-v4.2.7) (2026-06-04)

### Dependencies

- Bump axios from 1.15.2 to 1.16.0 ([79204b7](https://github.com/City-of-Helsinki/kukkuu-admin/commit/79204b728675752f05c470acc9b4e845b46c9dce))
- Bump vitest from 3.2.4 to 4.1.0 ([885459e](https://github.com/City-of-Helsinki/kukkuu-admin/commit/885459ed1b46f84775f37f86101298d481a01860))
- Vite 8 migration required for vitest ([43d1d0d](https://github.com/City-of-Helsinki/kukkuu-admin/commit/43d1d0d660b05727ed36049561db8176cb06f9b7))

## [4.2.6](https://github.com/City-of-Helsinki/kukkuu-admin/compare/kukkuu-admin-v4.2.5...kukkuu-admin-v4.2.6) (2026-05-11)

### Dependencies

- Bump @babel/plugin-transform-modules-systemjs ([1e3f286](https://github.com/City-of-Helsinki/kukkuu-admin/commit/1e3f2866726349dd5706f76a25f3afff635247a9))
- Bump axios from 1.15.0 to 1.15.2 ([adf5e91](https://github.com/City-of-Helsinki/kukkuu-admin/commit/adf5e914a006614951c741d6937ee3830db24b6b))
- Bump fast-uri from 3.1.0 to 3.1.2 ([96c7236](https://github.com/City-of-Helsinki/kukkuu-admin/commit/96c7236ba1f0f2e1d63e540b85fa77fe923079e2))
- Bump postcss from 8.5.9 to 8.5.14 ([8a7a355](https://github.com/City-of-Helsinki/kukkuu-admin/commit/8a7a3555f8159ca2ceb2461d64f1483802077d4e))

## [4.2.5](https://github.com/City-of-Helsinki/kukkuu-admin/compare/kukkuu-admin-v4.2.4...kukkuu-admin-v4.2.5) (2026-04-23)

### Dependencies

- Bump follow-redirects from 1.15.11 to 1.16.0 ([ec53e69](https://github.com/City-of-Helsinki/kukkuu-admin/commit/ec53e69e268ed40fe76059641b43ba3bdea74153))

## [4.2.4](https://github.com/City-of-Helsinki/kukkuu-admin/compare/kukkuu-admin-v4.2.3...kukkuu-admin-v4.2.4) (2026-04-15)

### Dependencies

- Bump axios from 1.13.5 to 1.15.0 ([3f128bb](https://github.com/City-of-Helsinki/kukkuu-admin/commit/3f128bb4b2d136255218916aff6295f733f8cf19))
- Bump vite from 6.4.1 to 6.4.2 ([4e9d83f](https://github.com/City-of-Helsinki/kukkuu-admin/commit/4e9d83fdd587b4f121ade218a52676a0f8e9ce49))
- Update vulnerable packages ([c188e40](https://github.com/City-of-Helsinki/kukkuu-admin/commit/c188e40850420117949d6a54d41dd23a65dca56a))

## [4.2.3](https://github.com/City-of-Helsinki/kukkuu-admin/compare/kukkuu-admin-v4.2.2...kukkuu-admin-v4.2.3) (2026-03-23)

### Dependencies

- Bump eslint plugins Refs: RATY-299 ([9697b05](https://github.com/City-of-Helsinki/kukkuu-admin/commit/9697b05e8dcb7f9af6298879b8e15eff4002914a))
- Bump flatted from 3.4.1 to 3.4.2 ([96eb4ef](https://github.com/City-of-Helsinki/kukkuu-admin/commit/96eb4ef95a7d3b35e4e91108cfba1f2b2cd1a6bf))

## [4.2.2](https://github.com/City-of-Helsinki/kukkuu-admin/compare/kukkuu-admin-v4.2.1...kukkuu-admin-v4.2.2) (2026-03-16)

### Dependencies

- Bump axios from 1.12.0 to 1.13.5 ([6c28da1](https://github.com/City-of-Helsinki/kukkuu-admin/commit/6c28da1ca38f0313fed6a9cfbfe2a1206ccb93fe))
- Bump flatted from 3.3.2 to 3.4.1 ([8baed2b](https://github.com/City-of-Helsinki/kukkuu-admin/commit/8baed2bd38b6993979f26833be508a72e88807b6))

## [4.2.1](https://github.com/City-of-Helsinki/kukkuu-admin/compare/kukkuu-admin-v4.2.0...kukkuu-admin-v4.2.1) (2026-01-27)

### Dependencies

- Bump lodash from 4.17.21 to 4.17.23 ([f7c24a4](https://github.com/City-of-Helsinki/kukkuu-admin/commit/f7c24a4561c61b6ca305ee238c655ef1b34a77d2))

## [4.2.0](https://github.com/City-of-Helsinki/kukkuu-admin/compare/kukkuu-admin-v4.1.1...kukkuu-admin-v4.2.0) (2026-01-09)

### Features

- Yarn install hardening RATY-280 ([b522a60](https://github.com/City-of-Helsinki/kukkuu-admin/commit/b522a6048da5436a74c8417551561013ffe7d862))

### Bug Fixes

- Testcafe disable local network checks ([4a6ecda](https://github.com/City-of-Helsinki/kukkuu-admin/commit/4a6ecda479b9e33588899c217e774a4e88d29280))

## [4.1.1](https://github.com/City-of-Helsinki/kukkuu-admin/compare/kukkuu-admin-v4.1.0...kukkuu-admin-v4.1.1) (2025-12-09)

### Dependencies

- Bump jws from 3.2.2 to 3.2.3 ([91e29a6](https://github.com/City-of-Helsinki/kukkuu-admin/commit/91e29a637458f939097c63bba2f07d4fa1a1e86b))
- Upgrade jsonwebtoken to 9.0.3 ([19e6f18](https://github.com/City-of-Helsinki/kukkuu-admin/commit/19e6f186030b6c7055b61d87adaeaa09126160db))

## [4.1.0](https://github.com/City-of-Helsinki/kukkuu-admin/compare/kukkuu-admin-v4.0.6...kukkuu-admin-v4.1.0) (2025-11-26)

### Features

- Add csp report-uri Ref: KK-1477 ([7dc2e0b](https://github.com/City-of-Helsinki/kukkuu-admin/commit/7dc2e0bc056efd1f232344dcb546813fa842b232))
- Enable cloud Sentry Ref: KK-1477 ([4f4482f](https://github.com/City-of-Helsinki/kukkuu-admin/commit/4f4482ff7811f09038e2a1bc522dfaba5fb8adab))
- Generate sourcemaps Ref: KK-1477 ([4f4482f](https://github.com/City-of-Helsinki/kukkuu-admin/commit/4f4482ff7811f09038e2a1bc522dfaba5fb8adab))

### Bug Fixes

- Use correct release variable Ref: KK-1477 ([c881109](https://github.com/City-of-Helsinki/kukkuu-admin/commit/c881109058ac9c9232aa5929494803b70a797e74))

## [4.0.6](https://github.com/City-of-Helsinki/kukkuu-admin/compare/kukkuu-admin-v4.0.5...kukkuu-admin-v4.0.6) (2025-10-24)

### Dependencies

- Bump vite from 6.3.6 to 6.4.1 ([bb6087a](https://github.com/City-of-Helsinki/kukkuu-admin/commit/bb6087aaa0af8de8f83fc934acc63746818824b7))

## [4.0.5](https://github.com/City-of-Helsinki/kukkuu-admin/compare/kukkuu-admin-v4.0.4...kukkuu-admin-v4.0.5) (2025-10-06)

### Bug Fixes

- Enforce frozen lockfile by default ([03e9f9a](https://github.com/City-of-Helsinki/kukkuu-admin/commit/03e9f9afebcf702b32c10e14ac2b265f626987ca))

## [4.0.4](https://github.com/City-of-Helsinki/kukkuu-admin/compare/kukkuu-admin-v4.0.3...kukkuu-admin-v4.0.4) (2025-09-15)

### Dependencies

- Bump axios from 1.8.2 to 1.12.0 ([76a0be4](https://github.com/City-of-Helsinki/kukkuu-admin/commit/76a0be47ed8df2210a700f2acfb8576acdddcc4e))
- Bump vite from 6.0.11 to 6.3.6 ([135e278](https://github.com/City-of-Helsinki/kukkuu-admin/commit/135e278890b1d7e30ecabe732c357e83a1fe3d40))

## [4.0.3](https://github.com/City-of-Helsinki/kukkuu-admin/compare/kukkuu-admin-v4.0.2...kukkuu-admin-v4.0.3) (2025-08-15)

### Dependencies

- Bump form-data from 4.0.1 to 4.0.4 ([#354](https://github.com/City-of-Helsinki/kukkuu-admin/issues/354)) ([022c77c](https://github.com/City-of-Helsinki/kukkuu-admin/commit/022c77c973e2b227c3ef401a79b25029b34cbdf7))

## [4.0.2](https://github.com/City-of-Helsinki/kukkuu-admin/compare/kukkuu-admin-v4.0.1...kukkuu-admin-v4.0.2) (2025-06-10)

### Bug Fixes

- **event-image:** Error notification rendering for rejected uploads ([f31a226](https://github.com/City-of-Helsinki/kukkuu-admin/commit/f31a226d9e50dae1431618b577fad3689547cdfa))
- **event-image:** Preview in event edit view when changing the image ([716f37e](https://github.com/City-of-Helsinki/kukkuu-admin/commit/716f37ef439344d88dbf1097605afa986f5006ca))
- **event-image:** Set max size to 1MB for image upload ([ac18bea](https://github.com/City-of-Helsinki/kukkuu-admin/commit/ac18bea3b105e179d93ee4175381b9db2246e023))
- Set dependabot reviewers for ratkaisutoimisto ([d98aea9](https://github.com/City-of-Helsinki/kukkuu-admin/commit/d98aea9816abff362d21fea9bdc6528028381e35))

### Dependencies

- Bump @babel/helpers from 7.26.0 to 7.26.10 ([#343](https://github.com/City-of-Helsinki/kukkuu-admin/issues/343)) ([e573063](https://github.com/City-of-Helsinki/kukkuu-admin/commit/e5730639afb276f9a8a338c51a5f30e7e8a163e7))
- Bump @babel/runtime from 7.26.0 to 7.26.10 ([#342](https://github.com/City-of-Helsinki/kukkuu-admin/issues/342)) ([f116426](https://github.com/City-of-Helsinki/kukkuu-admin/commit/f11642687aadffb82576d4deb5d548b24dfcf241))
- Bump axios from 1.7.9 to 1.8.2 ([#341](https://github.com/City-of-Helsinki/kukkuu-admin/issues/341)) ([dec33d5](https://github.com/City-of-Helsinki/kukkuu-admin/commit/dec33d5e78108f23e8cad65013268c9ef87bd3df))

### Documentation

- Fix link to jwt config.ts ([c2990f1](https://github.com/City-of-Helsinki/kukkuu-admin/commit/c2990f1961470300ef75769fbfe243823f38bae8))

## [4.0.1](https://github.com/City-of-Helsinki/kukkuu-admin/compare/kukkuu-admin-v4.0.0...kukkuu-admin-v4.0.1) (2025-03-03)

### Bug Fixes

- AuthService resetAuthState should be asynchronous ([eb85340](https://github.com/City-of-Helsinki/kukkuu-admin/commit/eb85340be5dd12bacba1423a877b73b7568e4c3f))
- Convert ms to seconds for UserManager ([5720b5a](https://github.com/City-of-Helsinki/kukkuu-admin/commit/5720b5a35e6be2860420a7ddcb37c595daa6fc55))
- **deps:** Upgrade vitest coverage package ([fdec5b0](https://github.com/City-of-Helsinki/kukkuu-admin/commit/fdec5b081b0a1874c9d42f0c76943db852825386))
- **deps:** Upgrade vitest coverage package ([130eff1](https://github.com/City-of-Helsinki/kukkuu-admin/commit/130eff1eb86fe3a2bd9b065e1fe09ab561f3fd00))
- Hook usage error in OccurrenceAttendedField ([b538732](https://github.com/City-of-Helsinki/kukkuu-admin/commit/b5387325db4091d4fc5499b20665c06a86f139ec))
- **sonarcloud:** Use {Icon} instead of {Icon && Icon} in JSX ([76cc89d](https://github.com/City-of-Helsinki/kukkuu-admin/commit/76cc89d73e0de917c5439fb12ab497503482fe4d))
- Validation of the DateTimeTextField when it's disabled ([4d561e5](https://github.com/City-of-Helsinki/kukkuu-admin/commit/4d561e502083cf3e8132194bbebdda121fccffef))

## [4.0.0](https://github.com/City-of-Helsinki/kukkuu-admin/compare/kukkuu-admin-v3.6.0...kukkuu-admin-v4.0.0) (2025-02-06)

### ⚠ BREAKING CHANGES

- **vite:** migrate from CRA to Vite

### Features

- Add csp meta-tag ([081d783](https://github.com/City-of-Helsinki/kukkuu-admin/commit/081d783a982b8cc69be7d000e8be7b567779d123))
- Enable children resource only with viewFamilies permission ([8381e20](https://github.com/City-of-Helsinki/kukkuu-admin/commit/8381e2058bec910808d255fcbb40c25305cb275f))
- Use polling in docker development to enable hot reload ([2260422](https://github.com/City-of-Helsinki/kukkuu-admin/commit/2260422a3a3564806799104f6cc77cc1da423307))

### Bug Fixes

- Add blob to img-src CSP-rule ([2c09d8e](https://github.com/City-of-Helsinki/kukkuu-admin/commit/2c09d8ebd741a83bb8931a16bbf44488e1322a0c))
- Build and deps issues ([1868b01](https://github.com/City-of-Helsinki/kukkuu-admin/commit/1868b01390bd49634ab977b5f1b2922689926f00))
- **build:** Use build arg in docker static builder ([f72856b](https://github.com/City-of-Helsinki/kukkuu-admin/commit/f72856b150e1a66b49d719e5535842d192b157aa))
- **config:** Admin ui url ([ed16447](https://github.com/City-of-Helsinki/kukkuu-admin/commit/ed1644709be1b408e4c10f2bcb6aaa7d4f66f0e0))
- Consistency between pre-commit & non-pre-commit linting ([50e66be](https://github.com/City-of-Helsinki/kukkuu-admin/commit/50e66beec2bf8bdc5e307e2d53f762ded81d9cb1))
- Date formats of date fields ([778933e](https://github.com/City-of-Helsinki/kukkuu-admin/commit/778933ec2e4707108c433dfc87a61fd7701fa9fe))
- **deprecation:** Set package type to "module" ([2ac5a82](https://github.com/City-of-Helsinki/kukkuu-admin/commit/2ac5a8274561ce2e849a8808112fb61c75f54c8d))
- Disable React-admin telemetry ([8f9eb51](https://github.com/City-of-Helsinki/kukkuu-admin/commit/8f9eb519f66152ce760e81808b268e068cf8abd6))
- **docker:** Build ([ff6b515](https://github.com/City-of-Helsinki/kukkuu-admin/commit/ff6b515b87f6badc83723631c68293a0b1b39c9a))
- Eslint installation ([c832b2c](https://github.com/City-of-Helsinki/kukkuu-admin/commit/c832b2c28b64c02d513511f3d879a459303276cc))
- **eslint:** Improve linting ([8786e0b](https://github.com/City-of-Helsinki/kukkuu-admin/commit/8786e0b3f0c9816b9bb94124533bf3d1d03496ab))
- Eslintrc configuration ([3521306](https://github.com/City-of-Helsinki/kukkuu-admin/commit/352130656f02e4afc037ba9ed396482a2cf13c53))
- Husky pre-commit run vitest related with lint-staged ([0bc25f1](https://github.com/City-of-Helsinki/kukkuu-admin/commit/0bc25f150e802fa519209a7957bb44469f77cacd))
- Lint-staged should use format:code with max-warnings flag ([8086f82](https://github.com/City-of-Helsinki/kukkuu-admin/commit/8086f824080cb72eb3fb88f8bce22972647726c6))
- Linter and ts issues ([5e50046](https://github.com/City-of-Helsinki/kukkuu-admin/commit/5e5004602c29960c90e5a8f486ce8ce17df4e418))
- Linting issues ([5c6ba7f](https://github.com/City-of-Helsinki/kukkuu-admin/commit/5c6ba7f6f2f1349116491e5f104cbcc363f65277))
- **localdev:** Add localhost:_, 127.0.0.1:_ to CSP connect-src ([e599b59](https://github.com/City-of-Helsinki/kukkuu-admin/commit/e599b598585226ce4481b016e7407d93cb21f51e))
- Occurrence date time validation ([c59eb60](https://github.com/City-of-Helsinki/kukkuu-admin/commit/c59eb6067b539a68894c92332cc6cc6f32a7639d))
- Remove email, phone number & child link from occurence's user list ([29c4fae](https://github.com/City-of-Helsinki/kukkuu-admin/commit/29c4fae295ca7d20447ddb9e05aad5391499cbe7))
- Translation handling in events and event groups page ([1b1c454](https://github.com/City-of-Helsinki/kukkuu-admin/commit/1b1c4549a41177065003089793bee74d9c71c0aa))
- Ts issues ([f17c068](https://github.com/City-of-Helsinki/kukkuu-admin/commit/f17c068ff34343fc2dd9febab9da4289bbf6b2b5))

### Build System

- **vite:** Migrate from CRA to Vite ([bfcdf71](https://github.com/City-of-Helsinki/kukkuu-admin/commit/bfcdf7170aa19358d5b9cef59b56cb15bc0fe900))

## [3.6.0](https://github.com/City-of-Helsinki/kukkuu-admin/compare/kukkuu-admin-v3.5.0...kukkuu-admin-v3.6.0) (2024-11-05)

### Features

- Idle user 60mins logout ([dd95daf](https://github.com/City-of-Helsinki/kukkuu-admin/commit/dd95daf0fae6a96f3f4b0527c33590355f2b117f))

## [3.5.0](https://github.com/City-of-Helsinki/kukkuu-admin/compare/kukkuu-admin-v3.4.0...kukkuu-admin-v3.5.0) (2024-10-28)

### Features

- Add tixly ticket system ([0ea21cf](https://github.com/City-of-Helsinki/kukkuu-admin/commit/0ea21cfaa92bd431cb562d42d48204182a4eea78))
- Arrival status and mark as attended on ticket verification page ([1ab6439](https://github.com/City-of-Helsinki/kukkuu-admin/commit/1ab643900b5e27dd1516badd2e8f4c3d402ae5ab))
- Messages can be sent to all only with special permission ([ed29312](https://github.com/City-of-Helsinki/kukkuu-admin/commit/ed29312fd6920e371bace269159f89002ff50ab5))

### Bug Fixes

- Event api internal enrolment handling ([99b260f](https://github.com/City-of-Helsinki/kukkuu-admin/commit/99b260fd3857c00ef81502c4401b525f9414a809))

## [3.4.0](https://github.com/City-of-Helsinki/kukkuu-admin/compare/kukkuu-admin-v3.3.1...kukkuu-admin-v3.4.0) (2024-09-18)

### Features

- Add pagination to messages list ([dcfbef1](https://github.com/City-of-Helsinki/kukkuu-admin/commit/dcfbef117969d531223e5eecfb04e1d7e60c0067))

## [3.3.1](https://github.com/City-of-Helsinki/kukkuu-admin/compare/kukkuu-admin-v3.3.0...kukkuu-admin-v3.3.1) (2024-09-10)

### Bug Fixes

- The oidc silent token renew should e enabled by default ([1cbd0eb](https://github.com/City-of-Helsinki/kukkuu-admin/commit/1cbd0eb2cf7a59f22c983f2dbc242b4e30e71cf3))

## [3.3.0](https://github.com/City-of-Helsinki/kukkuu-admin/compare/kukkuu-admin-v3.2.1...kukkuu-admin-v3.3.0) (2024-09-05)

### Features

- Add working delete button to unsent message's detail page ([a9285cf](https://github.com/City-of-Helsinki/kukkuu-admin/commit/a9285cfef2d25d6544e20e879bf040dbee90c5a9))

### Bug Fixes

- Update the graphql schema ([4918880](https://github.com/City-of-Helsinki/kukkuu-admin/commit/491888069e3998f412e327501ac7358fb12f8211))

## [3.2.1](https://github.com/City-of-Helsinki/kukkuu-admin/compare/kukkuu-admin-v3.2.0...kukkuu-admin-v3.2.1) (2024-07-05)

### Bug Fixes

- Auth renewal should not reset a selected project ([c7888bf](https://github.com/City-of-Helsinki/kukkuu-admin/commit/c7888bf0c6a2a3f72ffc27a2bc98221a02a4bb6f))

## [3.2.0](https://github.com/City-of-Helsinki/kukkuu-admin/compare/kukkuu-admin-v3.1.0...kukkuu-admin-v3.2.0) (2024-06-11)

### Features

- Add silent token refreshing with Keycloak only ([f05ef57](https://github.com/City-of-Helsinki/kukkuu-admin/commit/f05ef5769ca9157d453e1cdd25beda2a5c03cc70))

## [3.1.0](https://github.com/City-of-Helsinki/kukkuu-admin/compare/kukkuu-admin-v3.0.2...kukkuu-admin-v3.1.0) (2024-05-29)

### Features

- Keycloak support for auth service and provider ([edb6872](https://github.com/City-of-Helsinki/kukkuu-admin/commit/edb6872f8c73a8fdf941dc30b0c8407b16b45b6d))

### Bug Fixes

- ToLocaleString gives different time prefixes in different envs ([3586163](https://github.com/City-of-Helsinki/kukkuu-admin/commit/3586163c1d96580d99b50e2938069592c8bd8ec8))
- Update graphql schema ([4751302](https://github.com/City-of-Helsinki/kukkuu-admin/commit/4751302b432b45a7c3ccc040662af2e53ac84adf))

## [3.0.2](https://github.com/City-of-Helsinki/kukkuu-admin/compare/kukkuu-admin-v3.0.1...kukkuu-admin-v3.0.2) (2024-03-14)

### Bug Fixes

- Occurrence creation and edit view ([0a9353c](https://github.com/City-of-Helsinki/kukkuu-admin/commit/0a9353c68b010dbb50b769c08593e7f31f2e2e5b))

## [3.0.1](https://github.com/City-of-Helsinki/kukkuu-admin/compare/kukkuu-admin-v3.0.0...kukkuu-admin-v3.0.1) (2024-02-15)

### Bug Fixes

- Events empty listing did not render any management buttons ([e390a49](https://github.com/City-of-Helsinki/kukkuu-admin/commit/e390a490102c847618f4b539cfa377feca84bd38))
- Remove the broken birthyear column from occurrence page ([e5b0b0e](https://github.com/City-of-Helsinki/kukkuu-admin/commit/e5b0b0e4192d00395f263996a12bd64953aec066))

## [3.0.0](https://github.com/City-of-Helsinki/kukkuu-admin/compare/kukkuu-admin-v2.0.1...kukkuu-admin-v3.0.0) (2024-01-24)

### ⚠ BREAKING CHANGES

- updated the schemas and types
- update child schema fields

### Features

- Update child schema fields ([2b60b4a](https://github.com/City-of-Helsinki/kukkuu-admin/commit/2b60b4a406dffee2ea0751f1b57c86b1669d8bff))

### Bug Fixes

- Child language choices field value rendering ([92e8f26](https://github.com/City-of-Helsinki/kukkuu-admin/commit/92e8f26323c2c9e1b84f9d534d7d8d02b1eca3cd))
- Child show view should show the birthyear ([0b925bd](https://github.com/City-of-Helsinki/kukkuu-admin/commit/0b925bd910ca5b864e6a6463a8ded8a4836d79fe))
- README omitting necessity of .env file, .env.local is not enough ([457b51c](https://github.com/City-of-Helsinki/kukkuu-admin/commit/457b51c573efad2bc395fd197f71563b37d9d75f))
- Running "yarn test" on Windows by using cross-env ([6f554d6](https://github.com/City-of-Helsinki/kukkuu-admin/commit/6f554d677463c27639956f36086b372bafe3820e))
- Sonarcloud issue typescript:S6582, prefer optional chain expression ([fb7f57b](https://github.com/City-of-Helsinki/kukkuu-admin/commit/fb7f57bd1182825bc852775b9beecdaf8d775b5d))
- Sonarcloud issue typescript:S6606, prefer ?? instead of || ([ae31395](https://github.com/City-of-Helsinki/kukkuu-admin/commit/ae313955fdfe1e8b1a9fef73fdd47d495148a1c9))

### Code Refactoring

- Updated the schemas and types ([3cc0ae3](https://github.com/City-of-Helsinki/kukkuu-admin/commit/3cc0ae3b2805cdcbda9dda9e8e1f407e1159da31))

## [2.0.1](https://github.com/City-of-Helsinki/kukkuu-admin/compare/kukkuu-admin-v2.0.0...kukkuu-admin-v2.0.1) (2023-12-21)

### Bug Fixes

- **messages:** Recipient count in the send email modal window ([9e73664](https://github.com/City-of-Helsinki/kukkuu-admin/commit/9e73664fa87e828f49ca70c6708f593bbadce8c1))
- **messages:** Recipient selection validation after change ([29de740](https://github.com/City-of-Helsinki/kukkuu-admin/commit/29de74013db21040403c0229ab7f82e9dc8ab8e2))
- Transform nulls to empty strings when sending data to the API ([b1d5413](https://github.com/City-of-Helsinki/kukkuu-admin/commit/b1d54131302c62b4900d0a379291b6f0b1d5b668))

## [2.0.0](https://github.com/City-of-Helsinki/kukkuu-admin/compare/kukkuu-admin-v1.11.1...kukkuu-admin-v2.0.0) (2023-10-30)

### ⚠ BREAKING CHANGES

- prettier v3 does not work with jest-snapshot
- messages view
- list pages reload when data changes in the list items
- add the missing save button toolbar into the event creation form
- occurrence creation
- event and groups listings
- the record context is available only inside the ra-view
- **crud:** migrate the views and their types
- **authprovider:** replace a history-hook with window replaceState
- **dataprovider:** migrate undoable to a mutation mode
- **dataprovider:** add query client with cache
- **dataprovider:** migrate queries, types and hooks
- **mui:** migrate the Material-ui v4 to v5
- upgrade all the dependencies

### Features

- Improved language tabs to fix the issues with translatable fields ([7c2df8b](https://github.com/City-of-Helsinki/kukkuu-admin/commit/7c2df8b809b8c9b76c6ec16db2234e3f852a8d84))

### Bug Fixes

- Add the missing save button toolbar into the event creation form ([79ddf0e](https://github.com/City-of-Helsinki/kukkuu-admin/commit/79ddf0e13ae809fbf2dfad6bde8aafe68a29dc78))
- **appbar:** Appbar color styles ([3719e14](https://github.com/City-of-Helsinki/kukkuu-admin/commit/3719e14cac226e5eb4f2c493762aa4b5226963a4))
- Browser test selector and unexpected constant truthiness ([460bea2](https://github.com/City-of-Helsinki/kukkuu-admin/commit/460bea2aa83a0110471865e51c371ecc202c7867))
- Data handling of EventsAndEventGroupsListToolbar-component ([13c98b3](https://github.com/City-of-Helsinki/kukkuu-admin/commit/13c98b35c2effc6d34258c8774ff81a3fa2fe294))
- Default import linter issues ([e19b239](https://github.com/City-of-Helsinki/kukkuu-admin/commit/e19b239d76081aefcdbe8eaf2f4c1e8efe3676a0))
- Event and groups listings ([33a4b95](https://github.com/City-of-Helsinki/kukkuu-admin/commit/33a4b95029759a9096b6760aa6c7de8d839e3cd2))
- Event group route navigation redirect ([3313450](https://github.com/City-of-Helsinki/kukkuu-admin/commit/331345034992eb5da62690c5f36f19e37786a12f))
- Image field on event creation ([696a7fc](https://github.com/City-of-Helsinki/kukkuu-admin/commit/696a7fc7cadc096c1838652ab9bc7d8cd0ce72db))
- Jest-dom extensions and jest env ([1accc72](https://github.com/City-of-Helsinki/kukkuu-admin/commit/1accc7262084a51a2875b1a9463e48fc4411c22d))
- Linter issues ([371c309](https://github.com/City-of-Helsinki/kukkuu-admin/commit/371c30919fccefcdb6334ae199f5791d91f5e7f3))
- List pages reload when data changes in the list items ([0a6626a](https://github.com/City-of-Helsinki/kukkuu-admin/commit/0a6626a7cbd9adf9933f151ff5a72b549eff0008))
- Messages details when no occurrences ([92dbd98](https://github.com/City-of-Helsinki/kukkuu-admin/commit/92dbd98000b1dfe9dea6db3898aa87ad15cb7dce))
- Messages view ([ccaa3b5](https://github.com/City-of-Helsinki/kukkuu-admin/commit/ccaa3b53efa7bb823d1c4a692e0e9c8f0c01cad2))
- **messages:** Occurrence selection ([e3b5345](https://github.com/City-of-Helsinki/kukkuu-admin/commit/e3b53457460dbafec16612a83db7748be5f794c8))
- Occurrence creation ([1f306ea](https://github.com/City-of-Helsinki/kukkuu-admin/commit/1f306ea456d6cf4757ce04a9a42e28e5ef97717e))
- Occurrence edit redirect ([f5389f3](https://github.com/City-of-Helsinki/kukkuu-admin/commit/f5389f309ff1b82a027ff2167b93fb927404276f))
- Prettier issues ([fa21165](https://github.com/City-of-Helsinki/kukkuu-admin/commit/fa211652d0e45cb01e811b883e8bc7b74bc93e26))
- Prettier v3 does not work with jest-snapshot ([22dd196](https://github.com/City-of-Helsinki/kukkuu-admin/commit/22dd1968d9dcc88d1766b62873eb883a00fc63a1))
- Published field -component ([dca9f45](https://github.com/City-of-Helsinki/kukkuu-admin/commit/dca9f450b438064ebebcd6562e811d82c1c04b93))
- Remove the bulk actions from the datagrids ([1bb827f](https://github.com/City-of-Helsinki/kukkuu-admin/commit/1bb827f7f3182a159b8aa506c583b17472f983c9))
- The record context is available only inside the ra-view ([29861e3](https://github.com/City-of-Helsinki/kukkuu-admin/commit/29861e3cc969e7b3e3cd0c25e015c703fa8fe8b8))
- Toolbar projects dropdown ([4120c7e](https://github.com/City-of-Helsinki/kukkuu-admin/commit/4120c7ede65024cbdcdee8f0fa8fca0358621600))
- Venue show view layout ([78dfc47](https://github.com/City-of-Helsinki/kukkuu-admin/commit/78dfc470d00f59e3dd7331e0b54cd0f4d12e1f87))
- View title component mishandled a needles source-attribute ([64292e3](https://github.com/City-of-Helsinki/kukkuu-admin/commit/64292e36b5108397a037756ad9160a591cc0f1a4))

### Code Refactoring

- **authprovider:** Replace a history-hook with window replaceState ([44e6e23](https://github.com/City-of-Helsinki/kukkuu-admin/commit/44e6e232a6a8731a8905a305660b301d93d9eed8))
- **crud:** Migrate the views and their types ([e4ad65f](https://github.com/City-of-Helsinki/kukkuu-admin/commit/e4ad65fef85431b74fe198d93113ead61c75f104))
- **dataprovider:** Add query client with cache ([fb23936](https://github.com/City-of-Helsinki/kukkuu-admin/commit/fb23936bde223698882131c5a44b8e30d16c3c36))
- **dataprovider:** Migrate queries, types and hooks ([6f7462a](https://github.com/City-of-Helsinki/kukkuu-admin/commit/6f7462a63584a9a1d40574012e2066dd5bab4a01))
- **dataprovider:** Migrate undoable to a mutation mode ([8eb993f](https://github.com/City-of-Helsinki/kukkuu-admin/commit/8eb993fc4e6f0d96bbd62e1a391bc7a33ad2992e))
- **mui:** Migrate the Material-ui v4 to v5 ([3dacd0c](https://github.com/City-of-Helsinki/kukkuu-admin/commit/3dacd0c527e20bac0fe2c17b3c92879d3cf1a14d))
- Upgrade all the dependencies ([0f47e2d](https://github.com/City-of-Helsinki/kukkuu-admin/commit/0f47e2d16c141abb45bb0339e639263fad6ed0b2))

## [1.11.1](https://github.com/City-of-Helsinki/kukkuu-admin/compare/kukkuu-admin-v1.11.0...kukkuu-admin-v1.11.1) (2023-08-22)

### Bug Fixes

- Dockerfile base on ubi image DEVOPS-560 ([#239](https://github.com/City-of-Helsinki/kukkuu-admin/issues/239)) ([c6c5c10](https://github.com/City-of-Helsinki/kukkuu-admin/commit/c6c5c1044a5885b4f7eef7839427461eae6e05b4))

## [1.11.0] - 2023-05-10

### Added

- [#234](https://github.com/City-of-Helsinki/kukkuu-admin/pull/234) Add Lippupiste ticket system

## [1.10.1] - 2022-12-09

### Fixed

- [#223](https://github.com/City-of-Helsinki/kukkuu-admin/pull/223) Remove unneeded fields from occurrences query

## [1.10.0] - 2022-12-08

### Added

- [#212](https://github.com/City-of-Helsinki/kukkuu-admin/pull/212) Add import event passwords dialog
- [#213](https://github.com/City-of-Helsinki/kukkuu-admin/pull/213) Add passwords tab for Ticketmaster events
- [#214](https://github.com/City-of-Helsinki/kukkuu-admin/pull/214) Add event related external ticket system URL field
- [#215](https://github.com/City-of-Helsinki/kukkuu-admin/pull/215) Add ticketmaster event end time

### Fixed

- [#217](https://github.com/City-of-Helsinki/kukkuu-admin/pull/217) Tune occurrences queries
- [#218](https://github.com/City-of-Helsinki/kukkuu-admin/pull/218) Improve occurrences tab performance

## [1.9.2] - 2022-12-02

### Fixed

- Fixed Azure pipeline configurations

## [1.9.1] - 2022-12-01

### Fixed

- [#217](https://github.com/City-of-Helsinki/kukkuu-admin/pull/217) Removed unneeded fields from occurrences query to make it faster

## [1.9.0] - 2022-05-27

### Added

- [#201](https://github.com/City-of-Helsinki/kukkuu-admin/pull/201) [#202](https://github.com/City-of-Helsinki/kukkuu-admin/pull/202) Attended enrolment count in occurrence list under event

## [1.8.0] - 2022-04-06

### Added

- [#198](https://github.com/City-of-Helsinki/kukkuu-admin/pull/198) Event group republish features and status indicators

## [1.7.0] - 2022-03-09

### Added

- [#193](https://github.com/City-of-Helsinki/kukkuu-admin/pull/193) Ticket validation view
- [#195](https://github.com/City-of-Helsinki/kukkuu-admin/pull/195) SMS messages
- [#188](https://github.com/City-of-Helsinki/kukkuu-admin/pull/188) Azure-pipeline configurations

## [1.6.1] - 2021-12-09

### Added

- [#183](https://github.com/City-of-Helsinki/kukkuu-admin/pull/183) Use backend's new authentication error codes

## [1.6.0] - 2021-11-23

### Added

- [#178](https://github.com/City-of-Helsinki/kukkuu-admin/pull/178) Error page for authentication
- [#179](https://github.com/City-of-Helsinki/kukkuu-admin/pull/179) Guardian phone number to occurrence show view enrolments list

### Fixed

- [#176](https://github.com/City-of-Helsinki/kukkuu-admin/pull/176) Occurrence notification subscription always being shown as 0
- [#177](https://github.com/City-of-Helsinki/kukkuu-admin/pull/177) Total capacity count in event and event groups list
- [#178](https://github.com/City-of-Helsinki/kukkuu-admin/pull/178) Flaky login when redirect target was unclear or the sign in callback page itself
- [#179](https://github.com/City-of-Helsinki/kukkuu-admin/pull/179) Clicking a row in occurrence show view enrolments list

## [1.5.5] - 2021-04-26

### Added

- [#161](https://github.com/City-of-Helsinki/kukkuu-admin/pull/161) Test label in the login view in the test environment

### Changed

- [#157](https://github.com/City-of-Helsinki/kukkuu-admin/pull/157) Hide create event button when project does not allow loose events
- [#158](https://github.com/City-of-Helsinki/kukkuu-admin/pull/158) Hide event group create and edit button when the user is not authorized with CRUD permissions

### Fixed

- [#159](https://github.com/City-of-Helsinki/kukkuu-admin/pull/159) Zero recipient count being shown as a question mark
- [#160](https://github.com/City-of-Helsinki/kukkuu-admin/pull/160) Image being unremovable after saving
- [#165](https://github.com/City-of-Helsinki/kukkuu-admin/pull/165) Event editing causing its event group to be nullified

## [1.5.4] - 2021-02-11

### Fixed

- [#154](https://github.com/City-of-Helsinki/kukkuu-admin/pull/154) Production build API URL

## [1.5.3] - 2021-02-10

### Changed

- [#139](https://github.com/City-of-Helsinki/kukkuu-admin/pull/139) Application title
- [#141](https://github.com/City-of-Helsinki/kukkuu-admin/pull/141) Distinct test environment from production environment
- [#152](https://github.com/City-of-Helsinki/kukkuu-admin/pull/152) Translation sheet to one controlled by the executive office
- [#148](https://github.com/City-of-Helsinki/kukkuu-admin/pull/148) Hide publish button if user does not have permission to publish

### Fixed

- [#142](https://github.com/City-of-Helsinki/kukkuu-admin/pull/142) Missing labels in venue and event detail views
- [#144](https://github.com/City-of-Helsinki/kukkuu-admin/pull/144) Slow update of event and event group list by using confirmation pattern instead of undo pattern when deleting events
- [#147](https://github.com/City-of-Helsinki/kukkuu-admin/pull/147) Occurrence view crash on reload
- [#151](https://github.com/City-of-Helsinki/kukkuu-admin/pull/151) Crashing venue editing field when re-entering after a successful edit
- [#140](https://github.com/City-of-Helsinki/kukkuu-admin/pull/140), [#145](https://github.com/City-of-Helsinki/kukkuu-admin/pull/145) Event editing leading to an error when user set a non-required string value as empty

### Removed

- [#143](https://github.com/City-of-Helsinki/kukkuu-admin/pull/143) Helper text from venue amenities field

## [1.5.2] - 2021-01-28

No changes to source. Transferred infrastructure.

## [1.5.1] - 2021-01-19

### Added

- [#132](https://github.com/City-of-Helsinki/kukkuu-admin/pull/132) Add project select

### Changed

- [#130](https://github.com/City-of-Helsinki/kukkuu-admin/pull/130) Use GitHub flow instead of GitFlow

### Fixed

- [#134](https://github.com/City-of-Helsinki/kukkuu-admin/pull/134) Authorization check
- [#134](https://github.com/City-of-Helsinki/kukkuu-admin/pull/134) Unauthorized view styles

## [1.5.0] - 2020-12-17

### Added

- [#109](https://github.com/City-of-Helsinki/kukkuu-admin/pull/109) View for viewing event group details
- [#110](https://github.com/City-of-Helsinki/kukkuu-admin/pull/110) Breadcrumbs to event and event group views
- [#111](https://github.com/City-of-Helsinki/kukkuu-admin/pull/111) Event group creation view
- [#111](https://github.com/City-of-Helsinki/kukkuu-admin/pull/111) Event group editing view
- [#115](https://github.com/City-of-Helsinki/kukkuu-admin/pull/115) View for adding an event to an event group
- [#117](https://github.com/City-of-Helsinki/kukkuu-admin/pull/117) Breadcrumb to occurrence detail view
- [#118](https://github.com/City-of-Helsinki/kukkuu-admin/pull/118) Event group publish button
- [#127](https://github.com/City-of-Helsinki/kukkuu-admin/pull/127) Event ready button for event in an event group

### Changed

- [#107](https://github.com/City-of-Helsinki/kukkuu-admin/pull/107) apollo-client version to 3.0 branch
- [#112](https://github.com/City-of-Helsinki/kukkuu-admin/pull/112) Use GitHub Actions instead of Travis

## [1.4.0] - 2020-11-11

### Added

- Messages feature

## [1.3.0] - 2020-10-15

### Added

- Occurrence enrolments with no guardians now have placeholder values
- Number of people in queue and enrolled to event occurrence
- Number of people in queue to event page

### Fixed

- Reloading occurrence show field no longer returns a blank page

# 1.2.0

- Add occurrence `capacityOverride` field handling in create, edit and show occurrence views

This version requires Kukkuu backend v1.4.0 or newer.

# 1.1.0

- Hide export buttons
- Prevent published occurrence editing
- Enable event participants CHILD_AND_1_OR_2_GUARDIANS choice
- Make text fields render line breaks

# 1.0.1 - 1.0.3

Configuration changes to enable authentication for production environment.

# 1.0.0

First public release
