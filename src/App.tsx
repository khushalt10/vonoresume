import React from 'react';
import { AppLayout } from './components/layout/AppLayout';
import { ResumeCanvas } from './components/canvas/ResumeCanvas';
import './App.css';

const App: React.FC = () => {
  return (
    <AppLayout>
      <ResumeCanvas />
    </AppLayout>
  );
};

export default App;
