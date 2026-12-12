'use strict';

const DEFAULTS = {
  marinaId: 'perdido-bay-01',
  currency: 'USD',
  nightlyRatePerFoot: 2.75,
};

function quoteStay(boatLengthFeet, nights, options = {}) {
  const config = { ...DEFAULTS, ...options };
  if (boatLengthFeet <= 0 || nights <= 0) {
    throw new RangeError('boat length and nights must be positive');
  }
  const total = boatLengthFeet * nights * config.nightlyRatePerFoot;
  return {
    marinaId: config.marinaId,
    currency: config.currency,
    total: Math.floor(total * 100) / 100,
  };
}

module.exports = { quoteStay };
