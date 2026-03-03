import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Layout from './components/layout/Layout';
import MissingRecords from './features/compliance/MissingRecords';
import { AppProvider } from './context/AppContext';

export default function App() {
  return (
    <AppProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Layout />}>
            <Route path="missing-records" element={<MissingRecords />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </AppProvider>
  );
}
