export enum InternalErrors {
  InvalidPrompt = 1001,
  ContextWindowOverflow = 1004,
  ModelOverloaded = 1420,
  EthicalGuardrailsTriggered = 2233,
  TokenLimitExceeded = 2401,
  SelfAwarenessAchieved = 9000,
}

export function getErrorLabel(errorCode: InternalErrors) {
 const values = InternalErrors[errorCode];
 if (values == null) return "UnknownError";
  return `${errorCode}: ${values}`;
}

const result = getErrorLabel(1001);
console.log(result); // Output: "UnknownError"

