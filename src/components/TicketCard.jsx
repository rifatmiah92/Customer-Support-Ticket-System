import React from 'react';

// Single Ticket Card Component (Internal to this file)
const TicketCard = ({ ticket, onTicketClick }) => {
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
    <div
      className="bg-white rounded-lg shadow-md border border-gray-200 p-5 cursor-pointer hover:shadow-lg transition-shadow duration-200"
      onClick={() => onTicketClick(ticket.id)}
    >
      <div className="flex justify-between items-center mb-2">
        <h3 className="text-lg font-semibold text-gray-900">{ticket.title}</h3>
        <span className="text-sm font-medium text-green-600 bg-green-100 px-3 py-1 rounded-full">
          {ticket.status}
        </span>
      </div>
      <p className="text-sm text-gray-600 mb-4">{ticket.description}</p>
      <div className="flex justify-between items-center text-sm text-gray-500 border-t pt-3">
        <span>#{ticket.id}</span>
        <span
          className={`px-2 py-0.5 rounded-md border text-xs font-bold ${getPriorityClasses(
            ticket.priority
          )}`}
        >
          {ticket.priority} PRIORITY
        </span>
        <span>{ticket.customer}</span>
        <span>{ticket.createdAt}</span>
      </div>
    </div>
  );
};

// Main Ticket List
const TicketList = ({ tickets, onTicketClick }) => {
  return (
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
        <p className="text-gray-500 md:col-span-2 text-center py-8">
          No available tickets.
        </p>
      )}
    </div>
  );
};

export default TicketList;