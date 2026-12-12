# Bayline Booking Widget

Quotes nightly slip prices for Bayline Marinas (Orange Beach and Dauphin Island, Alabama).

## Usage

```js
const { quoteStay } = require('./src/widget');

quoteStay(32, 3, { locationId: 'perdido-bay-01' });
```

Options: `locationId`, `currency`, `nightlyRatePerFoot`.
