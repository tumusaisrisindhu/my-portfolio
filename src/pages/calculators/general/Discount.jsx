import CalculatorForm from "../../../components/calculators/CalculatorForm";
import { calculateDiscount } from "../../../services/api";

const fields = [
  { name: "original_price", label: "Original Price (₹)" },
  { name: "discount_value", label: "Discount" },
  { name: "discount_type", label: "Discount Type", options: [["percentage", "Percentage (%)"], ["value", "Flat Value (₹)"]], initial: "percentage" },
];
const results = [["discount_amount", "Discount Amount"], ["final_price", "Final Price"]];

export default function Discount() {
  return <CalculatorForm title="Discount" fields={fields} calculate={calculateDiscount} results={results}
    formula="Final Price = Original Price − Discount Amount"
    explanation="For a percentage discount, the discount amount is the original price multiplied by the discount rate." />;
}
