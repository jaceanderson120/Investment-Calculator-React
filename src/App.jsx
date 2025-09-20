import UserInputs from "./components/UserInputs";

import { useState } from "react";

function App() {
  const [userInputs, setUserInputs] = useState({
    annualInvestment: 10000,
    initialInvestment: 1200,
    duration: 10,
    expectedReturn: 6,
  });

  function handleChange(newValue, key) {
    setUserInputs((prevInputs) => {
      return { ...prevInputs, [key]: newValue };
    });
  }

  return (
    <UserInputs
      userInputs={userInputs}
      handleChange={handleChange}
    ></UserInputs>
  );
}

export default App;
