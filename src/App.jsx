
import React from 'react';
import { FormProvider, useFormContext } from './FormContext';
import Step1 from "../src/Components/Step1";
import Step2 from '../src/Components/Step2';
import Confirmation from '../src/Components/Confirmation';
import {motion} from "framer-motion"


const MultiStepForm = () => {
  const { currentStep } = useFormContext();
  
  const renderCurrentStep = () => {
    switch (currentStep) {
      case 1:
        return <Step1 />;
      case 2:
        return <Step2 />;
      case 3:
        return <Confirmation />;
      default:
        return <Step1 />;
    }
  };
  
  return (
    <div className="min-h-screen bg-black py-8 p-3">
      <div className="max-w-xl mx-auto bg-white rounded-lg shadow-lg shadow-orange-500 p-8">
        <motion.h1 
        initial={{y:-100, opacity:0}}
        animate={{y:[0,20,0], opacity:1}}
        transition={{duration:1, ease:"easeInOut", repeat:Infinity, repeatDelay:1}}
        className="md:text-5xl text-3xl underline font-bold text-center text-gray-800 mb-8">
          Multi-Step Registration Form
        </motion.h1>

        <div className="min-h-96">
          {renderCurrentStep()}
        </div>
      </div>
    </div>
  );
};


const App = () => {
  return (
    <FormProvider>
      <MultiStepForm />
    </FormProvider>
  );
};

export default App;
