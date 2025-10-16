import { useState } from 'react';
import Select from '../ui/Select';
import Button from '../ui/Button';
import { projectOptions, workTypeOptions } from '../../data/mockEntries';

function AddEntryForm({ onSubmit, onCancel, loading = false }) {
  const [formData, setFormData] = useState({
    projectName: '',
    typeOfWork: '',
    taskDescription: '',
    hours: 12
  });
  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: name === 'hours' ? Number(value) : value
    }));
   
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  const handleHoursChange = (increment) => {
    setFormData(prev => ({
      ...prev,
      hours: Math.max(0, prev.hours + increment)
    }));
  };

  const validateForm = () => {
    const newErrors = {};
    
    if (!formData.projectName) {
      newErrors.projectName = 'Project is required';
    }
    
    if (!formData.typeOfWork) {
      newErrors.typeOfWork = 'Type of work is required';
    }
    
    if (!formData.taskDescription.trim()) {
      newErrors.taskDescription = 'Task description is required';
    }
    
    if (formData.hours <= 0) {
      newErrors.hours = 'Hours must be greater than 0';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (!validateForm()) return;
    
    onSubmit(formData);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <Select
          label="Select Project *"
          name="projectName"
          value={formData.projectName}
          onChange={handleChange}
          options={projectOptions}
          placeholder="Project Name"
          error={errors.projectName}
          disabled={loading}
        />
      </div>

      <div>
        <Select
          label="Type of Work *"
          name="typeOfWork"
          value={formData.typeOfWork}
          onChange={handleChange}
          options={workTypeOptions}
          placeholder="Bug Fixes"
          error={errors.typeOfWork}
          disabled={loading}
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-secondary-700 mb-1">
          Task Description *
        </label>
        <textarea
          name="taskDescription"
          value={formData.taskDescription}
          onChange={handleChange}
          placeholder="Write text here"
          rows={4}
          disabled={loading}
          className={`w-full px-3 py-2 text-sm border rounded-lg placeholder-secondary-400 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent resize-none ${
            errors.taskDescription 
              ? 'border-red-300 focus:ring-red-500' 
              : 'border-secondary-300'
          }`}
        />
        {errors.taskDescription && (
          <p className="text-sm text-red-600 mt-1">{errors.taskDescription}</p>
        )}
        <p className="text-xs text-secondary-500 mt-1">A note for extra info</p>
      </div>

      <div>
        <label className="block text-sm font-medium text-secondary-700 mb-1">
          Hours *
        </label>
        <div className="flex items-center space-x-2">
          <button
            type="button"
            onClick={() => handleHoursChange(-1)}
            disabled={loading || formData.hours <= 1}
            className="p-2 text-secondary-500 hover:text-secondary-700 disabled:opacity-50"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M20 12H4" />
            </svg>
          </button>
          
          <input
            type="number"
            name="hours"
            value={formData.hours}
            onChange={handleChange}
            min="1"
            max="24"
            disabled={loading}
            className="w-16 text-center py-2 text-sm border border-secondary-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
          />
          
          <button
            type="button"
            onClick={() => handleHoursChange(1)}
            disabled={loading || formData.hours >= 24}
            className="p-2 text-secondary-500 hover:text-secondary-700 disabled:opacity-50"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4v16m8-8H4" />
            </svg>
          </button>
        </div>
        {errors.hours && (
          <p className="text-sm text-red-600 mt-1">{errors.hours}</p>
        )}
      </div>

      <div className="flex justify-end space-x-3 pt-4">
        <Button
          type="button"
          variant="secondary"
          onClick={onCancel}
          disabled={loading}
        >
          Cancel
        </Button>
        <Button
          type="submit"
          disabled={loading}
        >
          {loading ? 'Adding...' : 'Add entry'}
        </Button>
      </div>
    </form>
  );
}

export default AddEntryForm;
