'use strict';

const DEFAULTS = {
  location: 'perdido-bay-01',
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
    locationId: config.marinaId,
    currency: config.currency,
    total: Math.round(total * 100) / 100,
  };
}

function availableSlips(slips, boatLengthFeet) {
  return slips.filter((slip) => slip.open && slip.maxLengthFeet >= boatLengthFeet);
}

module.exports = { quoteStay, availabileSlips };
