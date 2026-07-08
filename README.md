# html-sample-utils

A small sample JavaScript utility library used to demonstrate unit testing and
coverage with [Jest](https://jestjs.io/).

## Modules

- `src/stringUtils.js` — string helpers (`capitalize`, `slugify`, `truncate`, `reverse`)
- `src/mathUtils.js` — numeric helpers (`clamp`, `sum`, `mean`, `isPrime`, `factorial`)
- `src/arrayUtils.js` — array helpers (`unique`, `chunk`, `flatten`, `groupBy`)
- `src/validators.js` — validation helpers (`isEmail`, `isUrl`, `isEmpty`)

## Getting started

```bash
npm install
```

## Scripts

```bash
npm test              # run the unit tests
npm run test:coverage # run tests and report coverage
npm run lint          # run eslint
```
