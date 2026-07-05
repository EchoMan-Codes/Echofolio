import React from 'react';
import CustomCursor from '../ui/CustomCursor';

export default function Layout({ children }) {
  return (
    <>
      <CustomCursor />
      <main className="relative w-full min-h-screen overflow-hidden text-white bg-black">
        {children}
      </main>
    </>
  );
}
