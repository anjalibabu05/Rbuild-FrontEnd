import React from "react";
import Button from "@mui/material/Button";
import "./LandingPage.css";
import {Link} from 'react-router-dom'

const LandingPage = () => {
  return (
    <div>
      <section id="bg-1">
        <div className="row pt-5">
          <div className="col-4"></div>
          <div className="col-4 innerBox py-5 border rounded text-center">
            <h3>Designed To Get Hired</h3>
            <h4>Your Skills, Your story, Your Next Job - All In One</h4>
            <Link to='./resumeGenerator'>
              <Button variant="contained">Make Your Resume</Button>
            </Link>
          </div>
          <div className="col-4"></div>
        </div>
      </section>
      <section id="tools">
        <h3>Tools</h3>
        <div className="row">
          <div className="col-6 p-5">
            <h4>Resume</h4>
            <p>Create unlimited new resumes and easily edit them afterwards.</p>
            <h4>Cover Letters</h4>
            <p>Easily write professional cover letters.</p>
            <h4>Jobs</h4>
            <p>Automatically receive new and relevant job postings.</p>
            <h4>Application</h4>
            <p>
              Effortlessly manage and track your job applications in an
              organized manner.
            </p>
          </div>
          <div className="col-6">
            <img
              src="https://cdn-images.zety.com/images/zety/landings/builder/resume-builder-jumbotron-image@3x.png"
              alt=""
              height={"500px"}
              width={"500px"}
            />
          </div>
        </div>
      </section>
      {/*  */}
      <section id="bg-2"></section>
      {/* Testimonials */}
      <section>
        <h3>Testimony</h3>
        <div className="row">
          <div className="col-6">
            <h4>Trusted by professionals worldwide.</h4>
            <p>
              At LiveCareer, we don't just help you create résumés — we help you
              land the job. Whether you're a seasoned professional or just
              starting out, our tools are designed to get results.
            </p>
            <p>
              In fact, users who used LiveCareer reported getting hired an
              average of 48 days faster.
            </p>
            <p>
              In fact, users who used LiveCareer reported getting hired an
              average of 48 days faster.
            </p>
          </div>
          <div className="col-6">
            <div className="row my-3">
              <div className="col-3">
                <img
                  src="https://imgv3.fotor.com/images/blog-cover-image/ID-Photo-Requirements-for-Passport-and-Identity-Card.jpg"
                  alt=""
                  className="img-fluid"
                />
              </div>
              <div className="col-3">
                <img
                  src="https://imgv3.fotor.com/images/blog-cover-image/ID-Photo-Requirements-for-Passport-and-Identity-Card.jpg"
                  alt=""
                  className="img-fluid"
                />
              </div>
              <div className="col-3">
                <img
                  src="https://imgv3.fotor.com/images/blog-cover-image/ID-Photo-Requirements-for-Passport-and-Identity-Card.jpg"
                  alt=""
                  className="img-fluid"
                />
              </div>
              <div className="col-3">
                <img
                  src="https://imgv3.fotor.com/images/blog-cover-image/ID-Photo-Requirements-for-Passport-and-Identity-Card.jpg"
                  alt=""
                  className="img-fluid"
                />
              </div>
            </div>
            {/*  */}
            <div className="row my-3">
              <div className="col-3">
                <img
                  src="https://imgv3.fotor.com/images/blog-cover-image/ID-Photo-Requirements-for-Passport-and-Identity-Card.jpg"
                  alt=""
                  className="img-fluid"
                />
              </div>
              <div className="col-3">
                <img
                  src="https://imgv3.fotor.com/images/blog-cover-image/ID-Photo-Requirements-for-Passport-and-Identity-Card.jpg"
                  alt=""
                  className="img-fluid"
                />
              </div>
              <div className="col-3">
                <img
                  src="https://imgv3.fotor.com/images/blog-cover-image/ID-Photo-Requirements-for-Passport-and-Identity-Card.jpg"
                  alt=""
                  className="img-fluid"
                />
              </div>
              <div className="col-3">
                <img
                  src="https://imgv3.fotor.com/images/blog-cover-image/ID-Photo-Requirements-for-Passport-and-Identity-Card.jpg"
                  alt=""
                  className="img-fluid"
                />
              </div>
            </div>
            <div className="row my-3">
              <div className="col-3">
                <img
                  src="https://imgv3.fotor.com/images/blog-cover-image/ID-Photo-Requirements-for-Passport-and-Identity-Card.jpg"
                  alt=""
                  className="img-fluid"
                />
              </div>
              <div className="col-3">
                <img
                  src="https://imgv3.fotor.com/images/blog-cover-image/ID-Photo-Requirements-for-Passport-and-Identity-Card.jpg"
                  alt=""
                  className="img-fluid"
                />
              </div>
              <div className="col-3">
                <img
                  src="https://imgv3.fotor.com/images/blog-cover-image/ID-Photo-Requirements-for-Passport-and-Identity-Card.jpg"
                  alt=""
                  className="img-fluid"
                />
              </div>
              <div className="col-3">
                <img
                  src="https://imgv3.fotor.com/images/blog-cover-image/ID-Photo-Requirements-for-Passport-and-Identity-Card.jpg"
                  alt=""
                  className="img-fluid"
                />
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default LandingPage;