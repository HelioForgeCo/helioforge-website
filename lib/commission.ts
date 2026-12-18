function parseAmount(value: string, max: number, whole = false) {
  const input = value.trim();
  if (!/^(?:[0-9]+|[0-9]{1,3}(?:,[0-9]{3})+)(?:\.[0-9]{1,2})?$/.test(input)) return null;
  if (whole && input.includes(".")) return null;
  const parsed = Number(input.replaceAll(",", ""));
  return parsed <= max ? parsed : null;
}

export function estimateCommission(
  orders: string,
  average: string,
  shipping: string,
  success: number,
  rate: number,
) {
  const placed = parseAmount(orders, 1_000_000, true);
  const value = parseAmount(average, 10_000_000);
  const delivery = parseAmount(shipping, 100_000);
  const valid = placed !== null && value !== null && delivery !== null;
  const completed = valid ? Math.round((placed * success) / 100) : 0;
  const merchandise = valid ? completed * value : 0;
  const commission = merchandise * rate;
  const excludedShipping = valid ? completed * delivery : 0;

  return { placed, value, delivery, valid, completed, merchandise, commission, excludedShipping };
}
