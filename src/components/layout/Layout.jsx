import React from 'react';
import CustomCursor from '../ui/CustomCursor';
import Navbar from './Navbar';

export default function Layout({ children }) {
  return (
    <>
      <CustomCursor />
      <Navbar />
      <main className="relative w-full min-h-screen overflow-hidden text-white bg-black">
        {children}
      </main>
    </>
  );
}
