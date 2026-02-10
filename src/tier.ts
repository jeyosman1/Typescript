export function calculateApiCost(numReqs: number, tier?: string) {
   
    if (tier === "pro") {
        return numReqs * 0.05;
    }
    if (tier === "enterprise") {
        return numReqs * 0.03;
    }

    return numReqs * 0.1
}

console.log(calculateApiCost(10)); // 0.5, calculateApiCost



//_____________________________
type Tier = "standard" | "pro" | "enterprise";
///____________________________
function calculateApiCost1(requestCount: number, tier?: Tier): number {
  // base price when no tier is provided
  const defaultRate = 0.10;

  // different tiers get different per-request rates
  const rateByTier: Record<Tier, number> = {
    standard: 0.10,
    pro: 0.08,
    enterprise: 0.05,
  };

  const rate = tier ? rateByTier[tier] : defaultRate;

  return requestCount * rate;
}

// examples:
calculateApiCost1(100); // 100 * 0.10 = 10
calculateApiCost1(100, "pro"); // 100 * 0.08 = 8
calculateApiCost1(100, "enterprise"); // 100 * 0.05 = 5