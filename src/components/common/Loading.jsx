/**
 * Loading Component
 * 
 * PROBLEM IT SOLVES: Provides consistent loading states across the app.
 * Better UX than blank screens during API calls.
 * 
 * REAL-WORLD: Loading states are essential because:
 * - Users expect feedback during async operations
 * - Prevents confusion about app responsiveness
 * - Professional appearance
 */

const Loading = ({ size = 'md' }) => {
  const sizeClasses = {
    sm: 'w-4 h-4',
    md: 'w-8 h-8',
    lg: 'w-12 h-12',
  };

  return (
    <div className="flex justify-center items-center py-8">
      <div
        className={`${sizeClasses[size]} border-4 border-primary-200 border-t-primary-500 rounded-full animate-spin`}
      ></div>
    </div>
  );
};

export default Loading;






