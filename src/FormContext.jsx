// FormContext.js
import React, { createContext, useContext, useState } from 'react';

const FormContext = createContext();

export const FormProvider = ({ children }) => {
  const [formData, setFormData] = useState({
    
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    street: '',
  });
  
  const [currentStep, setCurrentStep] = useState(1);
  const totalSteps = 3;
  
  const updateFormData = (field, value) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };
  
  const nextStep = () => {
    setCurrentStep(prev => prev + 1)
  };
  
  const prevStep = () => {
   setCurrentStep(prev=> prev-1 )
  };
  
  const goToStep = (step) => {
      setCurrentStep(step);
  };
  
  return (
    <FormContext.Provider value={{
      formData,
      updateFormData,
      currentStep,
      totalSteps,
      nextStep,
      prevStep,
      goToStep
    }}>
      {children}
    </FormContext.Provider>
  );
};


export const useFormContext = () => {
  const context = useContext(FormContext);
  if (!context) {
    throw new Error('useFormContext must be used within a FormProvider');
  }
  return context;
};