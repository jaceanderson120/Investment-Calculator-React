import UserInputs from "./components/UserInputs";
import InvestmentTable from "./components/InvestmentTable";
import { calculateInvestmentResults, formatter } from "./util/investment";

import { useState } from "react";

function App() {
  const [userInputs, setUserInputs] = useState({
    annualInvestment: 10000,
    initialInvestment: 1200,
    duration: 10,
    expectedReturn: 6,
  });

  let investmentResults = calculateInvestmentResults(userInputs);

  function handleChange(newValue, key) {
    setUserInputs((prevInputs) => {
      return { ...prevInputs, [key]: newValue };
    });
  }

  const isValid = userInputs.duration >= 1;

  return (
    <>
      <UserInputs
        userInputs={userInputs}
        handleChange={handleChange}
      ></UserInputs>
      {!isValid && (
        <p className="center">Please enter a duration greater than 0.</p>
      )}
      {isValid && (
        <InvestmentTable investmentData={investmentResults}></InvestmentTable>
      )}
    </>
  );
}

export default App;
