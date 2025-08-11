
import React from 'react';

const Workflow_feature = (props) => {
  return (
    <div className="holder flex justify-center items-center">
      <div className="main w-11/12 my-5 lg:my-6 flex justify-evenly">
        <div className="icons w-6/12 flex justify-center items-start my-2">
          <img
            src="https://upload.wikimedia.org/wikipedia/commons/thumb/3/3b/Eo_circle_green_checkmark.svg/1024px-Eo_circle_green_checkmark.svg.png"
            alt="check"
            className="w-5 border rounded-full"
          />
        </div>
        <div className="texts text-white">
          <h1 className="text-md font-semibold lg:text-xl">{props.heading}</h1>
          <p className="px-1 py-2 lg:text-md text-sm">{props.para}</p>
        </div>
      </div>
    </div>
  );
};

export default Workflow_feature;
