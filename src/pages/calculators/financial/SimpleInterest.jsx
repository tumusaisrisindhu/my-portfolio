import CalculatorForm from "../../../components/calculators/CalculatorForm";
import { loanFields } from "../../../components/calculators/calculatorFields";
import { calculateSimpleInterest } from "../../../services/api";

const fields = [
  ...loanFields,
  { name: "time", label: "Tenure" },
  { name: "tenure_type", label: "Tenure Unit", options: ["days", "months", "quarterly", "half-yearly", "yearly"], initial: "yearly" },
];
const results = [["simple_interest", "Simple Interest"], ["total_amount", "Total Amount"]];

export default function SimpleInterest() {
  return <CalculatorForm title="Simple Interest" fields={fields} calculate={calculateSimpleInterest} results={results}
    formula="SI = (P × R × T) / 100" explanation="P is the principal, R is the annual percentage rate, and T is the tenure in years." />;
}
