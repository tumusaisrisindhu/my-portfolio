import CalculatorForm from "../../../components/calculators/CalculatorForm";
import { loanFields } from "../../../components/calculators/calculatorFields";
import { calculateCompoundInterest } from "../../../services/api";

const fields = [
  ...loanFields,
  { name: "time", label: "Tenure" },
  { name: "tenure_type", label: "Tenure Unit", options: ["days", "months", "years"], initial: "years" },
  { name: "frequency_type", label: "Compounding Frequency", options: ["daily", "monthly", "quarterly", "half-yearly", "yearly"], initial: "yearly" },
];
const results = [["compound_interest", "Compound Interest"], ["total_amount", "Total Amount"]];

export default function CompoundInterest() {
  return <CalculatorForm title="Compound Interest" fields={fields} calculate={calculateCompoundInterest} results={results}
    formula="A = P(1 + R/N)ᴺᵀ" explanation="P is the principal, R is the annual rate as a decimal, N is the number of compounding periods per year, and T is the tenure in years." />;
}
