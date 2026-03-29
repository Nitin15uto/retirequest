export function sipCorpus(monthly: number, annualRate: number, years: number) {
  const r = annualRate / 12 / 100;
  const n = years * 12;
  return monthly * ((Math.pow(1 + r, n) - 1) / r) * (1 + r);
}

export function requiredSIP(target: number, annualRate: number, years: number) {
  const r = annualRate / 12 / 100;
  const n = years * 12;
  return target * r / ((Math.pow(1 + r, n) - 1) * (1 + r));
}

export function yearByYearData(monthly: number, annualRate: number, years: number) {
  return Array.from({ length: years + 1 }, (_, y) => ({
    year: y,
    corpus: Math.round(sipCorpus(monthly, annualRate, y)),
    invested: Math.round(monthly * y * 12)
  }));
}
