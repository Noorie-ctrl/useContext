
import React from 'react';
import { ChevronRight, User } from 'lucide-react';
import { useFormContext } from '../FormContext';
import {motion} from "framer-motion"
const Step1 = () => {
  const { formData, updateFormData, nextStep } = useFormContext();
  
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    updateFormData(name, value);
  };
  
  const isStepValid = () => {
    return formData.firstName.trim() && formData.lastName.trim() && 
           formData.email.trim() && formData.phone.trim();
  };
  
  return (
    <div className="space-y-6">
      <div className="flex items-center space-x-2 mb-6">
        <User className="md:w-8 md:h-8 h-10 w-10 text-orange-600" />
        <h2 className="md:text-4xl text-2xl font-bold text-gray-800">Personal Information</h2>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            First Name *
          </label>
          <input
            type="text"
            name="firstName"
            value={formData.firstName}
            onChange={handleInputChange}
            className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2  focus:ring-orange-500 focus:border-orange-500"
            placeholder="Enter your first name"
          />
        </div>
        
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Last Name *
          </label>
          <input
            type="text"
            name="lastName"
            value={formData.lastName}
            onChange={handleInputChange}
            className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2  focus:ring-orange-500 focus:border-orange-500"
            placeholder="Enter your last name"
          />
        </div>
      </div>
      
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Email Address *
        </label>
        <input
          type="email"
          name="email"
          value={formData.email}
          onChange={handleInputChange}
          className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2  focus:ring-orange-500 focus:border-orange-500"
          placeholder="Enter your email address"
        />
      </div>
      
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Phone Number *
        </label>
        <input
          type="tel"
          name="phone"
          value={formData.phone}
          onChange={handleInputChange}
          className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-orange-500"
          placeholder="Enter your phone number"
        />
      </div>
      
      <div className="flex justify-end pt-4">
        <motion.button
          whileHover={{scale:1.05}}
          whileTap={{scale:0.95}}
          onClick={nextStep}
          disabled={!isStepValid()}
          className="flex items-center shadow-md shadow-black space-x-2 bg-orange-600 hover:bg-orange-500 disabled:bg-black/50 disabled:cursor-not-allowed text-white px-6 py-2 rounded-md transition-colors duration-200"
        >
          <span>Next</span>
          <ChevronRight className="w-4 h-4" />
        </motion.button>
      </div>
    </div>
  );
};

export default Step1;