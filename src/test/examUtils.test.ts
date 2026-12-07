import { describe, it, expect } from 'vitest';
import {
  calculateExamFeeForClass,
  CentreExamConfig,
  FTRE_2026_DATE_SLOTS,
  DEFAULT_FTRE_DATE_PROVISIONING,
  buildTestDatesFromProvisioning,
  deriveProvisioningFromDates
} from '../admin/utils/examUtils';

describe('Exam Fee Calculation Engine', () => {
  const sampleConfig: CentreExamConfig = {
    id: 'test-exam',
    centreId: 'bhubaneswar',
    name: 'Big Bang Edge Test 2026',
    fullBrandedName: 'FIITJEE Big Bang Edge Test 2026',
    tagline: 'Some choices are obvious.',
    description: 'Test description',
    year: '2026',
    registrationOpen: true,
    targetClasses: ['Class V', 'Class VI', 'Class VII', 'Class VIII', 'Class IX', 'Class X', 'Class XI', 'Class XII Passout'],
    testDates: ['11th October 2026 (Sunday)'],
    modes: ['Offline'],
    venues: [],
    classFees: {
      'Class V': 200,
      'Class VI': 200,
      'Class VII': 200,
      'Class VIII': 200,
      'Class IX': 250,
      'Class X': 250,
      'Class XI': 250,
      'Class XII Passout': 300
    },
    defaultFee: 250,
    paymentModes: ['Online']
  };

  it('calculates junior class fees accurately (Class V - VIII -> ₹200)', () => {
    expect(calculateExamFeeForClass(sampleConfig, 'Class V')).toBe(200);
    expect(calculateExamFeeForClass(sampleConfig, 'Class VI')).toBe(200);
    expect(calculateExamFeeForClass(sampleConfig, 'Class VII')).toBe(200);
    expect(calculateExamFeeForClass(sampleConfig, 'Class VIII')).toBe(200);
  });

  it('calculates senior class fees accurately (Class IX - XII Passout)', () => {
    expect(calculateExamFeeForClass(sampleConfig, 'Class IX')).toBe(250);
    expect(calculateExamFeeForClass(sampleConfig, 'Class X')).toBe(250);
    expect(calculateExamFeeForClass(sampleConfig, 'Class XI')).toBe(250);
    expect(calculateExamFeeForClass(sampleConfig, 'Class XII Passout')).toBe(300);
    expect(calculateExamFeeForClass(sampleConfig, '12th Passout')).toBe(300);
    expect(calculateExamFeeForClass(sampleConfig, '12th passwout')).toBe(300);
  });

  it('handles bare roman numeral class inputs cleanly', () => {
    expect(calculateExamFeeForClass(sampleConfig, 'X')).toBe(250);
    expect(calculateExamFeeForClass(sampleConfig, 'V')).toBe(200);
  });

  it('falls back to default fee of 250 when config is null', () => {
    expect(calculateExamFeeForClass(null, 'Class X')).toBe(250);
    expect(calculateExamFeeForClass(null, undefined)).toBe(250);
  });

  it('provisions FTRE 2026 official dates (13th & 27th December 2026) cleanly', () => {
    // Default: both 13th December 2026 and 27th December 2026 active
    expect(buildTestDatesFromProvisioning(DEFAULT_FTRE_DATE_PROVISIONING)).toEqual([
      FTRE_2026_DATE_SLOTS.SLOT_1,
      FTRE_2026_DATE_SLOTS.SLOT_2
    ]);

    // Centre activates only 27th December 2026
    const onlySlot2 = buildTestDatesFromProvisioning({
      ...DEFAULT_FTRE_DATE_PROVISIONING,
      slot1Active: false
    });
    expect(onlySlot2).toEqual([FTRE_2026_DATE_SLOTS.SLOT_2]);

    // Round-trip derivation from testDates
    const derived = deriveProvisioningFromDates([
      FTRE_2026_DATE_SLOTS.SLOT_1,
      FTRE_2026_DATE_SLOTS.SLOT_2
    ]);
    expect(derived.slot1Active).toBe(true);
    expect(derived.slot2Active).toBe(true);
  });
});
