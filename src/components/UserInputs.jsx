export default function UserInputs({
  annualInvestment,
  initialInvestment,
  duration,
  expectedReturn,
  setAnnaul,
  setInitial,
  setDuaration,
  setExpected,
  handleChange,
  userInputs,
}) {
  return (
    <section id="user-input">
      <div className="input-group">
        <p>
          <label for="initial-investment">Initial Investment</label>
          <input
            id="initial-investment"
            type="number"
            value={userInputs.initialInvestment}
            onChange={(event) =>
              handleChange(+event.target.value, "initialInvestment")
            }
          ></input>
        </p>
        <p>
          <label for="annual-investment">Annual Investment</label>
          <input
            id="annual-investment"
            type="number"
            value={userInputs.annualInvestment}
            onChange={(event) =>
              handleChange(+event.target.value, "annualInvestment")
            }
          ></input>
        </p>
      </div>
      <div className="input-group">
        <p>
          <label for="expected-return">Expected Return</label>
          <input
            id="expected-return"
            type="number"
            value={userInputs.expectedReturn}
            onChange={(event) =>
              handleChange(+event.target.value, "expectedReturn")
            }
          ></input>
        </p>
        <p>
          <label for="duration">Duration</label>
          <input
            id="duration"
            type="number"
            value={userInputs.duration}
            onChange={(event) => handleChange(+event.target.value, "duration")}
          ></input>
        </p>
      </div>
    </section>
  );
}
