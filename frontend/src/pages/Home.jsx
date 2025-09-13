import { useState } from "react";
import Header from "../components/Header";
import Hero from "../components/Hero";
import FeaturesSection from "../components/FeaturesSection";
import NewCampaignForm from "../components/NewCampaignForm";
import Dashboard from "../components/Dashboard";
import Modal from "../components/UI/Modal";

export default function Home() {
  const [modalOpen, setModalOpen] = useState(false);

  const handleNewCampaign = (data) => {
    console.log("Form submitted:", data);
    setModalOpen(false);
  };

  return (
    <div>
      <Header onOpen={() => setModalOpen(true)} />
      <Hero onOpen={() => setModalOpen(true)} />

      <section id="features" className="py-12 px-6">
        <FeaturesSection />
      </section>

      <section id="dashboard" className="py-12 px-6">
        <Dashboard onNewCampaign={() => setModalOpen(true)} />
      </section>

      {/* Modal with Form */}
      <Modal open={modalOpen} onClose={() => setModalOpen(false)}>
        <NewCampaignForm
          onGenerate={handleNewCampaign}
          onClose={() => setModalOpen(false)}
        />
      </Modal>
    </div>
  );
}
