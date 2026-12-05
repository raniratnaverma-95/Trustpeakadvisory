export type SavingsInputs = {
  bondValue: number;
  marginPct: number;
  bgCommissionPct: number;
  suretyPremiumPct: number;
  tenureYears: number;
};

export type SavingsOutputs = {
  cashLocked: number;
  bgCharges: number;
  suretyPremium: number;
  workingCapitalFreed: number;
};

export const defaultSavingsInputs: SavingsInputs = {
  bondValue: 10000000,
  marginPct: 20,
  bgCommissionPct: 1.5,
  suretyPremiumPct: 1.0,
  tenureYears: 2,
};

export function computeSavings(inputs: SavingsInputs): SavingsOutputs {
  const { bondValue, marginPct, bgCommissionPct, suretyPremiumPct, tenureYears } = inputs;
  const cashLocked = (bondValue * marginPct) / 100;
  const bgCharges = (bondValue * bgCommissionPct * tenureYears) / 100;
  const suretyPremium = (bondValue * suretyPremiumPct * tenureYears) / 100;
  return {
    cashLocked,
    bgCharges,
    suretyPremium,
    workingCapitalFreed: cashLocked,
  };
}
