/**
 * Error Component
 * 
 * PROBLEM IT SOLVES: Displays error messages consistently.
 * Better UX than console errors or blank screens.
 */

const Error = ({ message = 'Something went wrong. Please try again.' }) => {
  return (
    <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg text-center">
      <p>{message}</p>
    </div>
  );
};

export default Error;






