
import React from 'react';
import { ChevronLeft, Check, Eye } from 'lucide-react';
import { useFormContext } from '../FormContext';
import {motion} from "framer-motion"

const Confirmation = () => {
  const { formData, prevStep } = useFormContext();
  
  const handleSubmit = () => {
    
    alert('Form submitted successfully!');
  
  };
  
  return (
    <div className="space-y-6">
      <div className="flex items-center space-x-2 mb-6">
        <Eye className="md:w-8 md:h-8 h-10 w-10 text-orange-600" />
        <h2 className="md:text-4xl text-2xl font-bold text-gray-800">Review & Confirm</h2>
      </div>
      
      <div className="shadow-md shadow-orange-500/50 hover:shadow-lg p-6 rounded-lg">
        <h3 className="text-3xl font-semibold text-gray-800 mb-4">Personal Information</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
          <div>
            <span className="font-medium text-gray-600">First Name:</span>
            <p className="text-gray-800">{formData.firstName}</p>
          </div>
          <div>
            <span className="font-medium text-gray-600">Last Name:</span>
            <p className="text-gray-800">{formData.lastName}</p>
          </div>
          <div>
            <span className="font-medium text-gray-600">Email:</span>
            <p className="text-gray-800">{formData.email}</p>
          </div>
          <div>
            <span className="font-medium text-gray-600">Phone:</span>
            <p className="text-gray-800">{formData.phone}</p>
          </div>
        </div>
      </div>
      
      <div className="shadow-md shadow-orange-500/50 hover:shadow-lg p-6 rounded-lg">
        <h3 className="text-3xl font-semibold text-gray-800 mb-4">Address Information</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
          <div className="md:col-span-2">
            <span className="font-medium text-gray-600">Street Address:</span>
            <p className="text-gray-800">{formData.street}</p>
          </div>
         
        </div>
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
         
          onClick={handleSubmit}
          className="flex shadow-black shadow-md items-center space-x-2 bg-orange-600 hover:bg-orange-700 text-white px-6 py-2 rounded-md transition-colors duration-200"
        >
          <Check className="w-4 h-4" />
          <span>Submit</span>
        </motion.button>
      </div>
    </div>
  );
};

export default Confirmation;