import { useState, useEffect } from 'react';
import Banner from './components/Banner';
import Footer from './components/Footer';
import Navbar from './components/Navbar';
import TicketList from './components/TicketList';
import TaskStatus from './components/TaskStatus';
import { toast } from 'react-toastify';

function App() {
  // All tickets that are not in progress or resolved
  const [availableTickets, setAvailableTickets] = useState([]);
  // Tickets added to the "Task Status"
  const [inProgressTickets, setInProgressTickets] = useState([]);
  // Tickets that are completed
  const [resolvedTickets, setResolvedTickets] = useState([]);

  // Fetch initial data from JSON
  useEffect(() => {
    fetch('/tickets.json')
      .then((res) => res.json())
      .then((data) => {
        setAvailableTickets(data);
      })
      .catch((err) => {
        console.error('Error fetching tickets:', err);
        toast.error('Could not load ticket data.');
      });
  }, []);

  // Function to move a ticket to "In Progress"
  const handleMoveToProgress = (ticketId) => {
    const ticketToMove = availableTickets.find((t) => t.id === ticketId);
    if (ticketToMove) {
      // Add to inProgress list
      setInProgressTickets([...inProgressTickets, ticketToMove]);
      // Remove from available list
      setAvailableTickets(availableTickets.filter((t) => t.id !== ticketId));
      toast.info(`Ticket #${ticketId} moved to In Progress.`);
    }
  };

  // Function to move a ticket from "In Progress" to "Resolved"
  const handleMarkAsResolved = (ticketId) => {
    const ticketToResolve = inProgressTickets.find((t) => t.id === ticketId);
    if (ticketToResolve) {
      // Add to resolved list
      setResolvedTickets([...resolvedTickets, ticketToResolve]);
      // Remove from inProgress list
      setInProgressTickets(inProgressTickets.filter((t) => t.id !== ticketId));
      toast.success(`Ticket #${ticketId} has been resolved!`);
    }
  };

  return (
    <div className="flex min-h-screen flex-col bg-gray-50">
      <Navbar />
      <main className="flex-grow container mx-auto px-4 py-8">
        <Banner
          inProgressCount={inProgressTickets.length}
          resolvedCount={resolvedTickets.length}
        />

        {/* Main Content Area */}
        <div className="mt-8 grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Side: Customer Tickets */}
          <div className="lg:col-span-2">
            <h2 className="text-2xl font-semibold text-gray-800 mb-4">
              Customer Tickets
            </h2>
            <TicketList
              tickets={availableTickets}
              onTicketClick={handleMoveToProgress}
            />
          </div>

          {/* Right Side: Task Status */}
          <div>
            <h2 className="text-2xl font-semibold text-gray-800 mb-4">
              Task Status
            </h2>
            <TaskStatus
              tasks={inProgressTickets}
              onCompleteClick={handleMarkAsResolved}
            />
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}

export default App;