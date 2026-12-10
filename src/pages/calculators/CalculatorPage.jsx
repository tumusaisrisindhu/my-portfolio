import { useState } from "react";
import CalculatorTabs from "../../components/calculators/CalculatorTabs";
import SimpleInterest from "./financial/SimpleInterest";
import CompoundInterest from "./financial/CompoundInterest";
import EMI from "./financial/EMI";
import Discount from "./general/Discount";

const calculators = {
  "simple-interest": SimpleInterest,
  "compound-interest": CompoundInterest,
  emi: EMI,
  discount: Discount,
};

export default function CalculatorPage() {
  const [activeCalculator, setActiveCalculator] = useState("simple-interest");
  const Calculator = calculators[activeCalculator];

  return (
    <div className="calculator-panel">
      <CalculatorTabs activeCalculator={activeCalculator} setActiveCalculator={setActiveCalculator} />
      <Calculator />
    </div>
  );
}
