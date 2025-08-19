import React from "react";
import { CiFileOn } from "react-icons/ci";
import { FaDownload } from "react-icons/fa6";
import {Link} from 'react-router-dom'
import Button from "@mui/material/Button";



const ResumeGenerator = () => {
  return (
    <div>
      <div className="row my-5 d-flex justify-content-evenly">
        <h3 className="text-center my-5">Create a job Winning Resume In Minutes</h3>
        <div className="col-4 border shadow p-5 text-center">
          <CiFileOn className="fs-1 my-3 text-center" />
          <h4>Add Your Information</h4>
          <p>Add Pre-Written Examples to Each Section</p>
          <h5>Step 1</h5>
        </div>
        <div className="col-4 border shadow p-5 text-center">
          <FaDownload className="fs-1 my-3 text-center" />
          <h4>Download Your Resume </h4>
          <p>Download And Start Applying</p>
          <h4>Step 2</h4>
        </div>
        <div className="d-flex justify-content-center my-5">
        <Link to='/form'>
              <Button variant="contained">Let's Get Started</Button>
            </Link>
        </div>
      </div>
    </div>
  );
};

export default ResumeGenerator;