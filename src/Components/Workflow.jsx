
import React from 'react';
import code from "../assets/code.jpg";
import Workflow_feature from './Workflow_feature';

const Workflow = () => {
  return (
    <div className="main2 w-11/12 mx-auto">

      <div className="heading2 px-9">
        <h1 className="text-white text-xl md:text-3xl font-semibold text-center">
          Enhance Your{" "}
          <span className="bg-gradient-to-r from-red-600 to-orange-500 bg-clip-text text-transparent">
            Coding Workflow
          </span>
        </h1>
      </div>

      <div className="content2 lg:flex">
        

        <div className="imgholder lg:w-7/12 md:w-10/12 mx-auto my-5">
          <img
            src={code}
            alt="Person coding on laptop"
            className="my-8 px-3 rounded-lg shadow-lg"
          />
        </div>

        <div className="features lg:my-12 md:mx-auto md:grid md:grid-rows-2 md:grid-cols-2 gap-4 lg:flex lg:flex-col justify-center items-center">
          <Workflow_feature
            heading="Code Merge Made Easy"
            para="Easily merge and manage your code with intuitive tools."
          />
          <Workflow_feature
            heading="Review Code Without Worry"
            para="Perform thorough code reviews with confidence and accuracy."
          />
          <Workflow_feature
            heading="AI Assistance to Reduce Time"
            para="Leverage AI to speed up your coding process and boost productivity."
          />
          <Workflow_feature
            heading="Share Work in Minutes"
            para="Quickly share your projects with your team or clients."
          />
        </div>
      </div>
    </div>
  );
};

export default Workflow;
