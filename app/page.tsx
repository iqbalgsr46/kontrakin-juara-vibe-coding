'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/lib/auth-context';
import Onboarding from './components/Onboarding';
import RoleSelection from './components/RoleSelection';
import OwnerLogin from './components/OwnerLogin';
import TenantLogin from './components/TenantLogin';
import OwnerRegister from './components/OwnerRegister';
import TenantRegister from './components/TenantRegister';
import TenantHome from './components/TenantHome';
import TenantProfile from './components/TenantProfile';
import TenantSearch from './components/TenantSearch';
import TenantPropertyDetail from './components/TenantPropertyDetail';
import TenantRentConfig from './components/TenantRentConfig';
import TenantPaymentSelection from './components/TenantPaymentSelection';
import TenantBookingSuccess from './components/TenantBookingSuccess';
import TenantRentalDetails from './components/TenantRentalDetails';
import TenantNotifications from './components/TenantNotifications';
import TenantPaymentHistory from './components/TenantPaymentHistory';
import TenantLeaseDetail from './components/TenantLeaseDetail';
import TenantChat from './components/TenantChat';
import TenantFavorites from './components/TenantFavorites';
import TenantTickets from './components/TenantTickets';
import TenantOwnerStore from './components/TenantOwnerStore';
import OwnerHome from './components/OwnerHome';
import OwnerDashboard from './components/OwnerDashboard';
import OwnerProperties from './components/OwnerProperties';
import OwnerAddProperty from './components/OwnerAddProperty';
import OwnerEditProperty from './components/OwnerEditProperty';
import OwnerTenants from './components/OwnerTenants';
import OwnerTickets from './components/OwnerTickets';

export default function Page() {
  const [step, setStep] = useState(1);
  const [selectedRole, setSelectedRole] = useState<string | null>(null);
  const [selectedPropertyId, setSelectedPropertyId] = useState<string | null>(null);
  const router = useRouter();
  const { currentUser, userProfile, loading } = useAuth();

  // Auth guard: redirect authenticated users to their dashboard
  useEffect(() => {
    if (!loading && currentUser && userProfile) {
      // If user is logged in and on an auth page (1-8), redirect to their dashboard
      if (step >= 1 && step <= 8) {
        if (userProfile.role === 'owner') {
          setStep(24);
        } else if (userProfile.role === 'tenant') {
          setStep(9);
        }
      }
    }
  }, [loading, currentUser, userProfile, step]);

  // Guard: prevent accessing app pages without authentication
  useEffect(() => {
    if (!loading && !currentUser && step >= 9) {
      // User is not logged in but trying to access protected pages
      setStep(4); // Send back to role selection
    }
  }, [loading, currentUser, step]);

  const handleNext = () => {
    if (step < 4) {
      setStep(step + 1);
    } else {
      router.push('/home');
    }
  };

  if (step === 1 || step === 2 || step === 3) {
    return <Onboarding step={step} setStep={setStep} handleNext={handleNext} />;
  }

  if (step === 4) {
    return <RoleSelection selectedRole={selectedRole} setSelectedRole={setSelectedRole} setStep={setStep} />;
  }

  if (step === 5) {
    return <TenantLogin setStep={setStep} />;
  }

  if (step === 6) {
    return <OwnerLogin setStep={setStep} />;
  }

  if (step === 7) {
    return <OwnerRegister setStep={setStep} />;
  }

  if (step === 8) {
    return <TenantRegister setStep={setStep} />;
  }

  if (step === 9) {
    return <TenantHome setStep={setStep} setSelectedPropertyId={setSelectedPropertyId} />;
  }

  if (step === 10) {
    return <TenantProfile setStep={setStep} />;
  }

  if (step === 11) {
    return <TenantSearch setStep={setStep} setSelectedPropertyId={setSelectedPropertyId} />;
  }

  if (step === 12) {
    return <TenantPropertyDetail setStep={setStep} propertyId={selectedPropertyId} />;
  }

  if (step === 13) {
    return <TenantRentConfig setStep={setStep} />;
  }

  if (step === 14) {
    return <TenantPaymentSelection setStep={setStep} />;
  }

  if (step === 15) {
    return <TenantBookingSuccess setStep={setStep} />;
  }

  if (step === 16) {
    return <TenantRentalDetails setStep={setStep} />;
  }

  if (step === 17) {
    return <TenantNotifications setStep={setStep} />;
  }

  if (step === 18) {
    return <TenantPaymentHistory setStep={setStep} />;
  }

  if (step === 19) {
    return <TenantLeaseDetail setStep={setStep} />;
  }

  if (step === 20) {
    return <TenantChat setStep={setStep} />;
  }

  if (step === 21) {
    return <TenantFavorites setStep={setStep} />;
  }

  if (step === 22) {
    return <TenantTickets setStep={setStep} />;
  }

  if (step === 23) {
    return <TenantOwnerStore setStep={setStep} propertyId={selectedPropertyId} />;
  }

  if (step === 24) {
    return <OwnerHome setStep={setStep} />;
  }

  if (step === 25) {
    return <OwnerDashboard setStep={setStep} />;
  }

  if (step === 26) {
    return <OwnerProperties setStep={setStep} setSelectedPropertyId={setSelectedPropertyId} />;
  }

  if (step === 27) {
    return <OwnerAddProperty setStep={setStep} />;
  }

  if (step === 28) {
    return <OwnerEditProperty setStep={setStep} propertyId={selectedPropertyId} />;
  }

  if (step === 29) {
    return <OwnerTenants setStep={setStep} />;
  }

  if (step === 30) {
    return <OwnerTickets setStep={setStep} />;
  }

  return null;
}
