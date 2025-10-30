import React from 'react';

const Footer = () => {
  return (
    <footer className="bg-white shadow-inner border-t mt-12">
      <div className="container mx-auto px-4 py-6 text-center text-gray-600">
        <p className="text-sm">
          &copy; {new Date().getFullYear()} CS - Ticket System. All rights
          reserved.
        </p>
        <p className="text-xs mt-1">
          Built with React & Tailwind CSS
        </p>
      </div>
    </footer>
  );
};

export default Footer;