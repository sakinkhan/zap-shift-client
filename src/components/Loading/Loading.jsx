import React from "react";

const Loading = () => {
  return (
    <div>
      <p className="font-extrabold text-5xl font-secondary text-center min-h-screen py-70">
        L<span className="loading loading-ring loading-xl text-error"></span>
        ading
        <span className="loading loading-dots loading-xl mt-4 text-error"></span>
      </p>
    </div>
  );
};

export default Loading;
