import { useState } from 'react';
import './styles/global.css';
import Splash from './components/Splash/Splash';
import Header from './components/Layout/Header';
import BottomNav from './components/Layout/BottomNav';
import Modal from './components/Layout/Modal';
import Overview from './components/Panels/Overview/Overview';
import Itinerary from './components/Panels/Itinerary/Itinerary';
import HalalPanel from './components/Panels/Halal/HalalPanel';
import TipsPanel from './components/Panels/Tips/TipsPanel';
import FoodMapPanel from './components/Panels/FoodMap/FoodMapPanel';

function App() {
  const [showSplash, setShowSplash] = useState(true);
  const [activeTab, setActiveTab] = useState('overview');
  const [modalOpen, setModalOpen] = useState(false);
  const [modalContent, setModalContent] = useState(null);

  const handleStartApp = () => {
    setShowSplash(false);
  };

  const openModal = (content) => {
    setModalContent(content);
    setModalOpen(true);
  };

  const closeModal = () => {
    setModalOpen(false);
    setModalContent(null);
  };

  return (
    <>
      <Splash visible={showSplash} onStart={handleStartApp} />

      <div className={`app ${!showSplash ? 'visible' : ''}`}>
        <Header />

        <div className="panels-container">
          <div className={`panel ${activeTab === 'overview' ? 'active' : ''}`}>
            <Overview onCityClick={openModal} />
          </div>
          <div className={`panel ${activeTab === 'itinerary' ? 'active' : ''}`}>
            <Itinerary />
          </div>
          <div className={`panel ${activeTab === 'map' ? 'active' : ''}`}>
            <FoodMapPanel isActive={activeTab === 'map'} />
          </div>
          <div className={`panel ${activeTab === 'halal' ? 'active' : ''}`}>
            <HalalPanel />
          </div>
          <div className={`panel ${activeTab === 'tips' ? 'active' : ''}`}>
            <TipsPanel />
          </div>
        </div>

        <BottomNav activeTab={activeTab} onTabChange={setActiveTab} />
      </div>

      <Modal open={modalOpen} onClose={closeModal}>
        {modalContent}
      </Modal>
    </>
  );
}

export default App;
