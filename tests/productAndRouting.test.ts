import test from 'node:test';
import assert from 'node:assert/strict';
import {
  calculateFitCoreRoi,
  calculatePaiseLedger,
  filterModulesByStatus,
  formatPaiseToINR,
} from '../src/lib/productCalculators.ts';
import { resolveLegacyHashRoute } from '../src/lib/routeUtils.ts';
import { CAMPUSONE_MODULES } from '../src/data/products/campusone.ts';

test('resolveLegacyHashRoute redirects legacy homepage hashes accurately', () => {
  assert.equal(resolveLegacyHashRoute('/', '#campusone'), '/products/campusone');
  assert.equal(resolveLegacyHashRoute('/', '#CAMPUS-ONE'), '/products/campusone');
  assert.equal(resolveLegacyHashRoute('/', '#erp'), '/products/campusone');
  assert.equal(resolveLegacyHashRoute('/', '#fitcore'), '/products/fitcore');
  assert.equal(resolveLegacyHashRoute('/', '#admissionzen'), '/products/admissionzen');
  assert.equal(resolveLegacyHashRoute('/', '#privacy'), '/privacy-policy');
  assert.equal(resolveLegacyHashRoute('/', '#terms'), '/terms-and-conditions');
});

test('resolveLegacyHashRoute ignores non-legacy hashes and non-home paths', () => {
  assert.equal(resolveLegacyHashRoute('/', '#contact'), null);
  assert.equal(resolveLegacyHashRoute('/', '#services'), null);
  assert.equal(resolveLegacyHashRoute('/products/campusone', '#campusone'), null);
  assert.equal(resolveLegacyHashRoute('/', ''), null);
});

test('CampusOne 64-bit Paise Ledger maintains exact BigInt precision', () => {
  const result = calculatePaiseLedger(3500, 125000, 15);
  assert.equal(result.totalTuitionPaise, 43750000000n);
  assert.equal(result.scholarshipDiscountPaise, 6562500000n);
  assert.equal(result.netFeeCollectionPaise, 37187500000n);
  assert.equal(formatPaiseToINR(result.netFeeCollectionPaise), '₹37,18,75,000');
});

test('CampusOne Paise Ledger sanitizes negative, NaN, and out-of-range scholarship inputs', () => {
  const neg = calculatePaiseLedger(-50, Number.NaN, 150);
  assert.equal(neg.totalTuitionPaise, 0n);
  assert.equal(neg.netFeeCollectionPaise, 0n);

  const clamped = calculatePaiseLedger(100, 10000, 150);
  assert.equal(clamped.scholarshipDiscountPaise, clamped.totalTuitionPaise);
  assert.equal(clamped.netFeeCollectionPaise, 0n);
});

test('FitCore ROI calculator computes illustrative recovery and sanitizes invalid values', () => {
  const normal = calculateFitCoreRoi(250, 1500);
  assert.equal(normal.estimatedLeakagePercent, 12);
  assert.equal(normal.estimatedMonthlyRecovery, 45000);
  assert.equal(normal.estimatedAnnualRecovery, 540000);
  assert.equal(normal.estimatedHoursSaved, 35);

  const invalid = calculateFitCoreRoi(-10, Number.NaN);
  assert.equal(invalid.estimatedMonthlyRecovery, 0);
  assert.equal(invalid.estimatedAnnualRecovery, 0);
  assert.equal(invalid.estimatedHoursSaved, 0);
});

test('CampusOne module status filter returns accurate subsets', () => {
  const all = filterModulesByStatus(CAMPUSONE_MODULES, 'All');
  const available = filterModulesByStatus(CAMPUSONE_MODULES, 'Available');
  const inDev = filterModulesByStatus(CAMPUSONE_MODULES, 'In Development');
  const planned = filterModulesByStatus(CAMPUSONE_MODULES, 'Planned');

  assert.equal(all.length, CAMPUSONE_MODULES.length);
  assert.equal(available.length + inDev.length + planned.length, CAMPUSONE_MODULES.length);
  assert.ok(available.every((m) => m.status === 'Available'));
  assert.ok(inDev.every((m) => m.status === 'In Development'));
  assert.ok(planned.every((m) => m.status === 'Planned'));
});
