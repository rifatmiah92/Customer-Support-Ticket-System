import React from 'react';

// Single Ticket Card Component
const TicketCard = ({ ticket, onTicketClick }) => {
  // Helper function for priority styling
  const getPriorityClasses = (priority) => {
    switch (priority) {
      case 'HIGH':
        return 'bg-red-100 text-red-800 border-red-300';
      case 'MEDIUM':
        return 'bg-yellow-100 text-yellow-800 border-yellow-300';
      case 'LOW':
        return 'bg-blue-100 text-blue-800 border-blue-300';
      default:
        return 'bg-gray-100 text-gray-800 border-gray-300';
    }
  };

  return (
    // Clicking the card triggers the onTicketClick function passed from App.jsx
    // This moves the ticket to 'In Progress'
    <div
      className="bg-white rounded-lg shadow-md border border-gray-200 p-5 cursor-pointer hover:shadow-lg transition-shadow duration-200"
      onClick={() => onTicketClick(ticket.id)}
    >
      <div className="flex justify-between items-start mb-3">
        {/* Ticket Title */}
        <h3 className="text-lg font-semibold text-gray-900 leading-snug pr-4">
          {ticket.title}
        </h3>
        {/* Open Status Tag */}
        <span className="text-xs font-medium text-green-600 bg-green-100 px-3 py-1 rounded-full flex-shrink-0">
          Open
        </span>
      </div>

      {/* Description */}
      <p className="text-sm text-gray-600 mb-4 h-10 overflow-hidden line-clamp-2">
        {ticket.description}
      </p>

      {/* Footer Info */}
      <div className="flex flex-wrap justify-between items-center text-sm text-gray-500 border-t pt-3">
        <span className="text-gray-700 font-bold mr-2">#{ticket.id}</span>
        
        {/* Priority Badge */}
        <span
          className={`px-2 py-0.5 rounded-md border text-xs font-bold mr-2 ${getPriorityClasses(
            ticket.priority
          )}`}
        >
          {ticket.priority} PRIORITY
        </span>
        
        <span className="text-gray-600 mr-2">{ticket.customer}</span>
        <span className="text-xs">{ticket.createdAt}</span>
      </div>
    </div>
  );
};

// Main Ticket List Component
const TicketList = ({ tickets, onTicketClick }) => {
  return (
    // Arranges tickets in a 2-column grid, responsive on mobile
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      {tickets.length > 0 ? (
        tickets.map((ticket) => (
          <TicketCard
            key={ticket.id}
            ticket={ticket}
            onTicketClick={onTicketClick}
          />
        ))
      ) : (
        <div className="md:col-span-2 bg-white p-8 rounded-lg shadow-md border border-gray-200">
          <p className="text-gray-500 text-center font-medium">
            No available customer tickets right now! 🎉
          </p>
        </div>
      )}
    </div>
  );
};

export default TicketList;