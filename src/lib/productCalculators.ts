/**
 * Pure, deterministic financial, ROI, and module-filtering helpers
 * for CampusOne ERP and FitCore OS interactive demos.
 * Sanitized against NaN, negative, and non-integer inputs.
 */

export interface PaiseLedgerResult {
  totalTuitionPaise: bigint;
  scholarshipDiscountPaise: bigint;
  netFeeCollectionPaise: bigint;
}

export function calculatePaiseLedger(
  studentStrength: number,
  tuitionFeeRupees: number,
  scholarshipPercent: number
): PaiseLedgerResult {
  const safeStudents = BigInt(Math.max(0, Math.round(Number.isFinite(studentStrength) ? studentStrength : 0)));
  const safeTuition = BigInt(Math.max(0, Math.round(Number.isFinite(tuitionFeeRupees) ? tuitionFeeRupees : 0)));
  const clampedPct = Math.min(100, Math.max(0, Math.round(Number.isFinite(scholarshipPercent) ? scholarshipPercent : 0)));

  const totalTuitionPaise = safeStudents * safeTuition * 100n;
  const scholarshipDiscountPaise = (totalTuitionPaise * BigInt(clampedPct)) / 100n;
  const netFeeCollectionPaise = totalTuitionPaise - scholarshipDiscountPaise;

  return {
    totalTuitionPaise,
    scholarshipDiscountPaise,
    netFeeCollectionPaise,
  };
}

export function formatPaiseToINR(paise: bigint): string {
  const rupees = Number(paise / 100n);
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(rupees);
}

export interface FitCoreRoiResult {
  estimatedLeakagePercent: number;
  estimatedMonthlyRecovery: number;
  estimatedAnnualRecovery: number;
  estimatedHoursSaved: number;
}

export function calculateFitCoreRoi(
  memberCount: number,
  avgMonthlyFee: number,
  leakagePercent = 12
): FitCoreRoiResult {
  const safeMembers = Math.max(0, Math.round(Number.isFinite(memberCount) ? memberCount : 0));
  const safeFee = Math.max(0, Math.round(Number.isFinite(avgMonthlyFee) ? avgMonthlyFee : 0));
  const safeLeakage = Math.min(100, Math.max(0, Number.isFinite(leakagePercent) ? leakagePercent : 12));

  const estimatedMonthlyRecovery = Math.round((safeMembers * safeFee * safeLeakage) / 100);
  const estimatedAnnualRecovery = estimatedMonthlyRecovery * 12;
  const estimatedHoursSaved = Math.round(safeMembers * 0.14);

  return {
    estimatedLeakagePercent: safeLeakage,
    estimatedMonthlyRecovery,
    estimatedAnnualRecovery,
    estimatedHoursSaved,
  };
}

export function filterModulesByStatus<T extends { status: string }>(
  modules: readonly T[],
  filter: string
): T[] {
  if (filter === 'All') return [...modules];
  return modules.filter((m) => m.status === filter);
}
