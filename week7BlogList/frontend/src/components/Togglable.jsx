import React from 'react';

export default function Togglable({ buttonLabel, children }) {
  return (
    <div className="collapse collapse-arrow bg-base-100 shadow border border-base-300 rounded-lg transition w-full sm:w-80 md:w-[36rem]">
      <input type="checkbox" /> {/* independent toggle control */}

      <div className="collapse-title text-lg font-medium">
        {buttonLabel}
      </div>

      <div className="collapse-content space-y-3">
        {children}
      </div>
    </div>
  );
}
