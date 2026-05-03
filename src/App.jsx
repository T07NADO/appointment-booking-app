import { useState } from "react";
import AuthScreen from "./components/AuthScreen";
import Header from "./components/Header";
import TabNav from "./components/TabNav";
import BookingSidebar from "./components/BookingSidebar";
import ServicesStep from "./components/ServicesStep";
import ProfessionalStep from "./components/ProfessionalStep";
import TimeStep from "./components/TimeStep";
import ConfirmStep from "./components/ConfirmStep";
import ConfirmationModal from "./components/ConfirmationModal";

export default function App() {
  const [user, setUser] = useState(null);
  const [currentStep, setCurrentStep] = useState(0);
  const [selectedServices, setSelectedServices] = useState([]);
  const [selectedProfessional, setSelectedProfessional] = useState(null);
  const [selectedDate, setSelectedDate] = useState(null);
  const [selectedTime, setSelectedTime] = useState(null);
  const [showModal, setShowModal] = useState(false);

  const handleLogin = (userData) => setUser(userData);

  const handleLogout = () => {
    setUser(null);
    setCurrentStep(0);
    setSelectedServices([]);
    setSelectedProfessional(null);
    setSelectedDate(null);
    setSelectedTime(null);
  };

  const handleToggleService = (service) => {
    setSelectedServices((prev) =>
      prev.some((s) => s.id === service.id)
        ? prev.filter((s) => s.id !== service.id)
        : [...prev, service]
    );
  };

  const handleSelectDate = (date) => {
    setSelectedDate(date);
    setSelectedTime(null);
  };

  const handleContinue = () => setCurrentStep((s) => Math.min(s + 1, 3));

  const handleCloseModal = () => {
    setShowModal(false);
    setCurrentStep(0);
    setSelectedServices([]);
    setSelectedProfessional(null);
    setSelectedDate(null);
    setSelectedTime(null);
  };

  if (!user) {
    return <AuthScreen onLogin={handleLogin} />;
  }

  return (
    <div className="min-h-screen bg-[#F8F8F8]">
      <Header user={user} onLogout={handleLogout} />
      <TabNav currentStep={currentStep} onStepClick={setCurrentStep} />

      <div className="flex flex-col md:flex-row gap-6 p-6 max-w-6xl mx-auto">
        <main className="flex-1 min-w-0">
          {currentStep === 0 && (
            <ServicesStep
              selectedServices={selectedServices}
              onToggleService={handleToggleService}
            />
          )}
          {currentStep === 1 && (
            <ProfessionalStep
              selectedProfessional={selectedProfessional}
              onSelectProfessional={setSelectedProfessional}
            />
          )}
          {currentStep === 2 && (
            <TimeStep
              selectedDate={selectedDate}
              selectedTime={selectedTime}
              onSelectDate={handleSelectDate}
              onSelectTime={setSelectedTime}
            />
          )}
          {currentStep === 3 && (
            <ConfirmStep
              selectedServices={selectedServices}
              selectedProfessional={selectedProfessional}
              selectedDate={selectedDate}
              selectedTime={selectedTime}
              onConfirm={() => setShowModal(true)}
            />
          )}
        </main>

        {currentStep < 3 && (
          <aside className="w-full md:w-80 shrink-0">
            <BookingSidebar
              selectedServices={selectedServices}
              currentStep={currentStep}
              selectedProfessional={selectedProfessional}
              selectedDate={selectedDate}
              selectedTime={selectedTime}
              onContinue={handleContinue}
            />
          </aside>
        )}
      </div>

      {showModal && <ConfirmationModal onClose={handleCloseModal} />}
    </div>
  );
}
