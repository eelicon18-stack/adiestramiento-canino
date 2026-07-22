import React, { useState, useEffect } from 'react';
import { User } from 'firebase/auth';
import { AppView, DogPlan, DogProfile } from './types';
import { defaultMaxPlan } from './data/mockData';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { MobileBottomBar } from './components/MobileBottomBar';
import { HeroLanding } from './components/HeroLanding';
import { QuestionnaireForm } from './components/QuestionnaireForm';
import { PaymentModal } from './components/PaymentModal';
import { MyPlanDashboard } from './components/MyPlanDashboard';
import { ProgressView } from './components/ProgressView';
import { AIChatModal } from './components/AIChatModal';
import {
  initAuth,
  googleSignIn,
  logout,
  saveDogPlanToFirestore,
  saveDogProfileToFirestore,
  getUserPlansFromFirestore,
} from './lib/firebase';

export default function App() {
  const [currentView, setCurrentView] = useState<AppView>('landing');
  const [dogProfile, setDogProfile] = useState<DogProfile>({
    name: 'Max',
    breed: 'Golden Retriever',
    age: 'Joven (1-3 años)',
    problem: 'Tira mucho de la correa durante los paseos y ladra a otros perros.',
  });
  const [plan, setPlan] = useState<DogPlan>(defaultMaxPlan);
  const [hasPlan, setHasPlan] = useState<boolean>(true);
  const [isGeneratingPlan, setIsGeneratingPlan] = useState<boolean>(false);
  const [isProcessingPayment, setIsProcessingPayment] = useState<boolean>(false);
  const [isChatOpen, setIsChatOpen] = useState<boolean>(false);
  const [user, setUser] = useState<User | null>(null);

  // Initialize Auth Listener & fetch saved Firestore plan if logged in
  useEffect(() => {
    const unsubscribe = initAuth(
      async (authUser) => {
        setUser(authUser);
        try {
          const plans = await getUserPlansFromFirestore(authUser.uid);
          if (plans && plans.length > 0) {
            setPlan(plans[0]);
            setHasPlan(true);
          }
        } catch (e) {
          console.error('Error cargando planes de Firestore:', e);
        }
      },
      () => {
        setUser(null);
      }
    );
    return () => unsubscribe();
  }, []);

  const handleGoogleLogin = async () => {
    try {
      const result = await googleSignIn();
      if (result) {
        setUser(result.user);
        // Save current dog profile & plan if existing
        if (result.user.uid && plan) {
          await saveDogProfileToFirestore(result.user.uid, dogProfile);
          await saveDogPlanToFirestore(result.user.uid, plan);
        }
      }
    } catch (err) {
      console.error('Error iniciación sesión con Google:', err);
    }
  };

  const handleGoogleLogout = async () => {
    await logout();
    setUser(null);
  };

  // Manual save to Firestore
  const handleSaveToFirebase = async () => {
    if (!user) {
      await handleGoogleLogin();
      return;
    }
    await saveDogProfileToFirestore(user.uid, dogProfile);
    await saveDogPlanToFirestore(user.uid, plan);
  };

  // Trigger Questionnaire submit -> goes to Payment Step
  const handleQuestionnaireSubmit = (profile: DogProfile) => {
    setDogProfile(profile);
    setCurrentView('payment');
  };

  // Confirm Payment -> Calls /api/generate-plan with Gemini
  const handleConfirmPayment = async () => {
    setIsProcessingPayment(true);
    try {
      const response = await fetch('/api/generate-plan', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          dogName: dogProfile.name,
          dogBreed: dogProfile.breed,
          dogAge: dogProfile.age,
          mainProblem: dogProfile.problem,
          imageBase64: dogProfile.photoBase64,
        }),
      });

      const data = await response.json();
      if (data.success && data.plan) {
        setPlan(data.plan);
        setHasPlan(true);

        if (user) {
          await saveDogProfileToFirestore(user.uid, dogProfile);
          await saveDogPlanToFirestore(user.uid, data.plan);
        }
      }
    } catch (err) {
      console.error('Failed to generate plan via API, using fallback:', err);
      setHasPlan(true);
    } finally {
      setIsProcessingPayment(false);
      setCurrentView('my-plan');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  // Regenerate Plan directly from dashboard
  const handleRegeneratePlan = async () => {
    setIsGeneratingPlan(true);
    try {
      const response = await fetch('/api/generate-plan', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          dogName: dogProfile.name,
          dogBreed: dogProfile.breed,
          dogAge: dogProfile.age,
          mainProblem: dogProfile.problem,
          imageBase64: dogProfile.photoBase64,
        }),
      });

      const data = await response.json();
      if (data.success && data.plan) {
        setPlan(data.plan);
        if (user) {
          await saveDogPlanToFirestore(user.uid, data.plan);
        }
      }
    } catch (err) {
      console.error('Error regenerating plan:', err);
    } finally {
      setIsGeneratingPlan(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#fbf9f8] text-[#1b1c1c] selection:bg-[#ffdcc3] pb-16 md:pb-0">
      {/* Top Bar */}
      <Header
        currentView={currentView}
        setCurrentView={setCurrentView}
        hasPlan={hasPlan}
        dogName={dogProfile.name}
        user={user}
        onLogin={handleGoogleLogin}
        onLogout={handleGoogleLogout}
      />

      {/* Main View Router */}
      <div className="flex-1">
        {currentView === 'landing' && (
          <HeroLanding
            onStartQuestionnaire={() => {
              setCurrentView('questionnaire');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            onViewSamplePlan={() => {
              setCurrentView('my-plan');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
          />
        )}

        {currentView === 'questionnaire' && (
          <QuestionnaireForm
            onSubmit={handleQuestionnaireSubmit}
            isGenerating={isGeneratingPlan}
          />
        )}

        {currentView === 'payment' && (
          <PaymentModal
            dogProfile={dogProfile}
            onConfirmPayment={handleConfirmPayment}
            onBack={() => setCurrentView('questionnaire')}
            isProcessing={isProcessingPayment}
          />
        )}

        {currentView === 'my-plan' && (
          <MyPlanDashboard
            plan={plan}
            onUpdatePlan={(updatedPlan) => {
              setPlan(updatedPlan);
              if (user) {
                saveDogPlanToFirestore(user.uid, updatedPlan);
              }
            }}
            onOpenChat={() => setIsChatOpen(true)}
            onRegeneratePlan={handleRegeneratePlan}
            user={user}
            onLogin={handleGoogleLogin}
            onSaveToFirebase={handleSaveToFirebase}
          />
        )}

        {currentView === 'progress' && (
          <ProgressView
            plan={plan}
            onOpenChat={() => setIsChatOpen(true)}
            user={user}
          />
        )}
      </div>

      {/* Footer */}
      <Footer />

      {/* Mobile Navigation Shell */}
      <MobileBottomBar
        currentView={currentView}
        setCurrentView={setCurrentView}
        hasPlan={hasPlan}
        onOpenChat={() => setIsChatOpen(true)}
      />

      {/* AI Behavior Consultant Chat Modal */}
      <AIChatModal
        isOpen={isChatOpen}
        onClose={() => setIsChatOpen(false)}
        dogProfile={dogProfile}
      />
    </div>
  );
}
