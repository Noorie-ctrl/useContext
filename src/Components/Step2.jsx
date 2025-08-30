
import React from 'react';
import { ChevronLeft, ChevronRight, MapPin } from 'lucide-react';
import { useFormContext } from "../FormContext"
import {motion} from "framer-motion"

const Step2 = () => {
  const { formData, updateFormData, nextStep, prevStep } = useFormContext();
  
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    updateFormData(name, value);
  };
  
  const isStepValid = () => {
    return formData.street.trim()
  };
  
  return (
    <div className="space-y-6">
      <div className="flex items-center space-x-2 mb-6">
        <MapPin className="md:w-8 md:h-8 h-10 w-10 text-orange-600" />
        <h2 className="md:text-4xl text-2xl font-bold text-gray-800">Address Information</h2>
      </div>
      
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Street Address *
        </label>
        <input
          type="text"
          name="street"
          value={formData.street}
          onChange={handleInputChange}
          className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-orange-500"
          placeholder="Enter your street address"
        />
      </div>
      
      
      
      <div className="flex justify-between pt-4">
        <motion.button
           whileHover={{scale:1.05}}
           whileTap={{scale:0.95}}
           onClick={prevStep}
           className="flex items-center space-x-2 bg-gray-500 hover:bg-gray-600 text-white px-6 py-2 rounded-md transition-colors duration-200"
        >
          <ChevronLeft className="w-4 h-4" />
          <span>Previous</span>
        </motion.button>
        
        <motion.button
          whileHover={{scale:1.05}}
          whileTap={{scale:0.95}}
          onClick={nextStep}
          disabled={!isStepValid()}
          className="flex items-center shadow-md shadow-black space-x-2 bg-orange-600 hover:bg-orange-700 disabled:bg-gray-300 disabled:cursor-not-allowed text-white px-6 py-2 rounded-md transition-colors duration-200"
        >
          <span>Next</span>
          <ChevronRight className="w-4 h-4" />
        </motion.button>
      </div>
    </div>
  );
};

export default Step2;