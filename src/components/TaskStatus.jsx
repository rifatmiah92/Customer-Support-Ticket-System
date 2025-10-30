import React from 'react';

const TaskStatus = ({ tasks, onCompleteClick }) => {
  return (
    <div className="bg-white rounded-lg shadow-md border border-gray-200 p-5 min-h-[300px]">
      {tasks.length === 0 ? (
        <div className="flex items-center justify-center h-full">
          <p className="text-gray-500 text-center">
            No tasks in progress.
            <br />
            Click a ticket to start working.
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          {tasks.map((task) => (
            <div
              key={task.id}
              className="flex justify-between items-center bg-gray-50 p-3 rounded-md border"
            >
              <div>
                <h4 className="font-medium text-gray-800">{task.title}</h4>
                <span className="text-sm text-gray-500">#{task.id}</span>
              </div>
              <button
                onClick={() => onCompleteClick(task.id)}
                className="bg-green-500 text-white px-3 py-1 rounded-md text-sm font-medium hover:bg-green-600 transition-colors"
              >
                Complete
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default TaskStatus;