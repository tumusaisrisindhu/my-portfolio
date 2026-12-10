import CalculatorForm from "../../../components/calculators/CalculatorForm";
import { loanFields } from "../../../components/calculators/calculatorFields";
import { calculateEMI } from "../../../services/api";

const fields = [
  ...loanFields,
  { name: "time", label: "Loan Tenure (Years)" },
  { name: "frequency", label: "Payment Frequency", options: ["weekly", "bi-weekly", "monthly", "quarterly", "half-yearly", "yearly"], initial: "monthly" },
];
const results = [
  ["emi", (result) => `${result.frequency ? result.frequency[0].toUpperCase() + result.frequency.slice(1) + " " : ""}Payment`],
  ["total_interest", "Total Interest"], ["total_payment", "Total Payment"],
];

export default function EMI() {
  return <CalculatorForm title="Loan Payments (EMI)" fields={fields} calculate={calculateEMI} results={results}
    formula="Payment = P × R × (1 + R)ᴺ / ((1 + R)ᴺ − 1)"
    explanation="P is the principal, R is the interest rate per payment period, and N is the total number of payments." />;
}
