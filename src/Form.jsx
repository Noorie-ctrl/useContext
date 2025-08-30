import React, { useContext } from "react";
import { FormContext } from "./FormContext";
import Step1 from "./Step1";
import Step2 from "./Step2";
import Confirmation from "./Confirmation";
import { useFormContext } from "./FormContext";  

const Form = () => {
  const { currentStep } =  useFormContext();

  return (
    <div>
      {currentStep === 1 && <Step1 />}
      {currentStep === 2 && <Step2 />}
      {currentStep === 3 && <Confirmation />}
    </div>
  );
};

export default Form;
