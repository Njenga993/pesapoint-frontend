import React from 'react';
import { useNavigate } from 'react-router-dom';

const CreateBusiness: React.FC = () => {
  const navigate = useNavigate();

  // TODO: Implement the form to create a business
  const handleCreateBusiness = () => {
    // After successful creation, you might want to refetch businesses
    // and then redirect the user to the dashboard.
    // For now, we'll just go back.
    navigate('/dashboard');
  };

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold">Create Your Business</h1>
      <p>This is a placeholder. Implement your business creation form here.</p>
      <button
        onClick={handleCreateBusiness}
        className="mt-4 px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
      >
        Simulate Creation & Go to Dashboard
      </button>
    </div>
  );
};

export default CreateBusiness;