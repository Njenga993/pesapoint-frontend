import React, { useEffect } from 'react';
import { Outlet, useNavigate } from 'react-router-dom';
import { useBusiness } from './BusinessContext';
import { Spinner } from '../components/ui';
import AppShell from '../components/Layout/Appshell'; // Import AppShell

const BusinessGate: React.FC = () => {
  const { businesses, activeBusiness, loading, error, isError, setActiveBusiness } = useBusiness();
  const navigate = useNavigate();

  useEffect(() => {
    // This effect only handles navigation. It does not render anything.
    if (loading || isError || error) {
      return;
    }

    // If an active business is already set, no need to do anything.
    if (activeBusiness) {
      return;
    }

    // --- CORE LOGIC: Decide where to go based on the number of businesses ---
    if (businesses.length === 0) {
      navigate('/create-business', { replace: true });
    } else if (businesses.length === 1) {
      setActiveBusiness(businesses[0]);
      navigate('/dashboard', { replace: true });
    } else if (businesses.length > 1) {
      navigate('/select-business', { replace: true });
    }
  }, [businesses, activeBusiness, loading, isError, error, navigate, setActiveBusiness]);

  // --- RENDER LOGIC ---
  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <Spinner size="lg" />
      </div>
    );
  }

  if (isError) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-red-500">Error loading business data.</div>
      </div>
    );
  }

  // --- THE KEY CHANGE ---
  // If an active business is set, render the AppShell which contains the page content.
  if (activeBusiness) {
    return (
      <AppShell>
        <Outlet />
      </AppShell>
    );
  }

  // If we're not loading and have no active business, it means we're about to navigate.
  // Render nothing briefly to avoid a flash of incorrect content.
  return null;
};

export default BusinessGate;