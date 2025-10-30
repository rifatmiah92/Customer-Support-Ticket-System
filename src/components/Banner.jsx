import React from 'react';

const Banner = ({ inProgressCount, resolvedCount }) => {
  return (
    <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
      {/* In-Progress Card */}
      <div className="bg-gradient-to-r from-purple-500 to-indigo-600 text-white p-8 rounded-lg shadow-lg">
        <h3 className="text-xl font-semibold mb-2">In-Progress</h3>
        <p className="text-5xl font-bold">{inProgressCount}</p>
      </div>
      
      {/* Resolved Card */}
      <div className="bg-gradient-to-r from-green-500 to-teal-600 text-white p-8 rounded-lg shadow-lg">
        <h3 className="text-xl font-semibold mb-2">Resolved</h3>
        <p className="text-5xl font-bold">{resolvedCount}</p>
      </div>
    </section>
  );
};

export default Banner;