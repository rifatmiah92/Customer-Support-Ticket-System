Live link : customar-servise-system.netlify.app


This project is a straightforward help desk ticket management application built with React and Tailwind CSS. The primary function is to allow a user, such as a Customer Support Agent, to view incoming customer tickets, select a ticket to start working on, and then mark it as fully resolved.

Setup and How to Run
To get this application running on your local machine, follow these steps. You will need to have Node.js and npm or yarn installed. First, open your terminal in the main project folder. Run npm install to download all necessary project dependencies. We also use a special library for attractive notifications, so please run npm install react-toastify separately to install it. Once the installations are complete, you can start the development server by running npm run dev. This command will provide you with a local URL, such as http://localhost:5173, which you can open in your web browser to view the running application.

Key React Concepts (A Beginner's Guide)
While building this system, several core React concepts were used. Understanding these is essential for any beginner React developer.

What is JSX, and why do we use it?
JSX stands for JavaScript XML. It is a syntax extension for JavaScript that looks very similar to standard HTML. We use JSX because it makes writing code for the user interface in React much easier and more intuitive. Instead of writing complex JavaScript functions to create and arrange elements, we can simply write code that looks like HTML, making our components clearer to read and maintain.

What is the difference between State and Props?
The difference between State and Props is fundamental in React. Props are used to pass data from a parent component down to a child component, like giving a child instructions. Props are read-only and cannot be changed by the child component that receives them. State, on the other hand, is used to manage data that is internal to a single component and is designed to change over time. The component itself controls and updates its own State using special functions.

What is the useState hook, and how does it work?
The useState hook is a function from React that allows you to add state variables to functional components. When you call useState, you provide an initial value for the state. The function then returns an array containing two items: the current value of the state and a function that you must use to update that value. When you use the update function, React automatically knows to re-render the component with the new data, keeping the user interface current.

How do you share state between components?
The standard method for sharing state between multiple components is called Lifting State Up. This involves moving the state declaration, using useState, to the closest common parent component that needs to access or control that data. The parent component then passes the state value and the state's update function down to the necessary child components using Props. This setup ensures that the data remains consistent across all components that depend on it.

How is event handling done in React?
Event handling in React is similar to handling events in plain HTML, but with some specific rules. Event names, such as click or change, are written in camelCase (e.g., onClick, not onclick). When assigning a handler, you pass a JavaScript function directly to the event attribute, not a string of code. React uses a consistent system known as Synthetic Events, which wraps the native browser events to ensure they behave predictably across all web browsers.

Task Completion Logic
The core logic for managing the workflow is centered around the state updates in the main application file. When a user clicks the Complete button for a ticket in the Task Status section, the following sequence of events occurs: the ticket is immediately removed from the In Progress list; it is then added to the Resolved list; consequently, the Resolved Count in the Banner increases, and the In Progress Count decreases; finally, a success notification appears on the screen to confirm the action.