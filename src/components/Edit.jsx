import React, { useState, useEffect } from "react";
import { RiFileEditLine } from "react-icons/ri";
import {
  Button,
  Box,
  Typography,
  Modal,
  TextField,
  Stack,
  Grid,
  CircularProgress,
} from "@mui/material";
import { getResumeEditAPI, updateHistoryAPI } from "../services/allAPIs";

const style = {
  position: "absolute",
  top: "50%",
  left: "50%",
  transform: "translate(-50%, -50%)",
  width: 600,
  maxHeight: "80vh",
  overflowY: "auto",
  bgcolor: "background.paper",
  border: "2px solid #000",
  boxShadow: 24,
  p: 4,
};

const Edit = ({ resumeId, onUpdate }) => {
  const [resumeDetails, setResumeDetails] = useState({
    personalData: {
      name: "",
      jobTitle: "",
      location: "",
      email: "",
      phoneNumber: "",
      github: "",
      linkedIn: "",
      portfolio: "",
    },
    education: {
      course: "",
      college: "",
      university: "",
      location: "",
      year: "",
    },
    experience: {
      jobrole: "",
      company: "",
      location: "",
      duration: "",
    },
    skills: [],
    summary: "",
  });

  const [open, setOpen] = useState(false);
  const [newSkill, setNewSkill] = useState(""); // for adding skill
  const [loading, setLoading] = useState(false); // loading state

  useEffect(() => {
    if (resumeId) {
      getResume();
    }
  }, [resumeId]);

  // ✅ Fetch resume details by ID
  const getResume = async () => {
    setLoading(true);
    try {
      const result = await getResumeEditAPI(resumeId);
      if (result?.data) {
        setResumeDetails(result.data);
      }
    } catch (err) {
      console.error("Error fetching resume:", err);
    } finally {
      setLoading(false);
    }
  };

  // ✅ Update resume
  const updateResume = async () => {
    if (!resumeDetails.personalData.name || !resumeDetails.personalData.email) {
      alert("Name and Email are required!");
      return;
    }

    setLoading(true);
    try {
      const result = await updateHistoryAPI(resumeId, resumeDetails);
      if (result?.data) {
        console.log("Updated:", result.data);
        onUpdate && onUpdate(result.data); // 🔥 Only call if function is passed
        setOpen(false);
      }
    } catch (err) {
      console.error("Error updating resume:", err);
    } finally {
      setLoading(false);
    }
  };

  // ✅ Add new skill
  const addSkill = () => {
    if (newSkill.trim() !== "") {
      setResumeDetails((prev) => ({
        ...prev,
        skills: [...prev.skills, newSkill.trim()],
      }));
      setNewSkill("");
    }
  };

  // ✅ Delete skill
  const deleteSkill = (index) => {
    setResumeDetails((prev) => ({
      ...prev,
      skills: prev.skills.filter((_, i) => i !== index),
    }));
  };

  return (
    <div>
      {/* Edit Button */}
      <Button onClick={() => setOpen(true)}>
        <RiFileEditLine />
      </Button>

      {/* Edit Modal */}
      <Modal open={open} onClose={() => setOpen(false)}>
        <Box sx={style}>
          <Typography id="modal-modal-title" variant="h6">
            Edit Resume
          </Typography>

          {/* --- Personal Details --- */}
          <h4>Personal Details</h4>
          <Grid container spacing={2} sx={{ mb: 2 }}>
            <Grid item xs={12}>
              <TextField
                label="Full Name"
                fullWidth
                variant="standard"
                value={resumeDetails.personalData.name}
                onChange={(e) =>
                  setResumeDetails({
                    ...resumeDetails,
                    personalData: {
                      ...resumeDetails.personalData,
                      name: e.target.value,
                    },
                  })
                }
              />
            </Grid>
            <Grid item xs={6}>
              <TextField
                label="Job Title"
                fullWidth
                variant="standard"
                value={resumeDetails.personalData.jobTitle}
                onChange={(e) =>
                  setResumeDetails({
                    ...resumeDetails,
                    personalData: {
                      ...resumeDetails.personalData,
                      jobTitle: e.target.value,
                    },
                  })
                }
              />
            </Grid>
            <Grid item xs={6}>
              <TextField
                label="Location"
                fullWidth
                variant="standard"
                value={resumeDetails.personalData.location}
                onChange={(e) =>
                  setResumeDetails({
                    ...resumeDetails,
                    personalData: {
                      ...resumeDetails.personalData,
                      location: e.target.value,
                    },
                  })
                }
              />
            </Grid>
          </Grid>

          {/* --- Contact Details --- */}
          <h3>Contact Details</h3>
          <Grid container spacing={2} sx={{ mb: 2 }}>
            <Grid item xs={6}>
              <TextField
                label="Email"
                fullWidth
                variant="standard"
                value={resumeDetails.personalData.email}
                onChange={(e) =>
                  setResumeDetails({
                    ...resumeDetails,
                    personalData: {
                      ...resumeDetails.personalData,
                      email: e.target.value,
                    },
                  })
                }
              />
            </Grid>
            <Grid item xs={6}>
              <TextField
                label="Phone Number"
                fullWidth
                variant="standard"
                value={resumeDetails.personalData.phoneNumber}
                onChange={(e) =>
                  setResumeDetails({
                    ...resumeDetails,
                    personalData: {
                      ...resumeDetails.personalData,
                      phoneNumber: e.target.value,
                    },
                  })
                }
              />
            </Grid>
            <Grid item xs={6}>
              <TextField
                label="GitHub"
                fullWidth
                variant="standard"
                value={resumeDetails.personalData.github}
                onChange={(e) =>
                  setResumeDetails({
                    ...resumeDetails,
                    personalData: {
                      ...resumeDetails.personalData,
                      github: e.target.value,
                    },
                  })
                }
              />
            </Grid>
            <Grid item xs={6}>
              <TextField
                label="LinkedIn"
                fullWidth
                variant="standard"
                value={resumeDetails.personalData.linkedIn}
                onChange={(e) =>
                  setResumeDetails({
                    ...resumeDetails,
                    personalData: {
                      ...resumeDetails.personalData,
                      linkedIn: e.target.value,
                    },
                  })
                }
              />
            </Grid>
            <Grid item xs={12}>
              <TextField
                label="Portfolio"
                fullWidth
                variant="standard"
                value={resumeDetails.personalData.portfolio}
                onChange={(e) =>
                  setResumeDetails({
                    ...resumeDetails,
                    personalData: {
                      ...resumeDetails.personalData,
                      portfolio: e.target.value,
                    },
                  })
                }
              />
            </Grid>
          </Grid>

          {/* --- Education --- */}
          <h3>Educational Details</h3>
          <Grid container spacing={2} sx={{ mb: 2 }}>
            <Grid item xs={6}>
              <TextField
                label="Course"
                fullWidth
                variant="standard"
                value={resumeDetails.education.course}
                onChange={(e) =>
                  setResumeDetails({
                    ...resumeDetails,
                    education: {
                      ...resumeDetails.education,
                      course: e.target.value,
                    },
                  })
                }
              />
            </Grid>
            <Grid item xs={6}>
              <TextField
                label="College"
                fullWidth
                variant="standard"
                value={resumeDetails.education.college}
                onChange={(e) =>
                  setResumeDetails({
                    ...resumeDetails,
                    education: {
                      ...resumeDetails.education,
                      college: e.target.value,
                    },
                  })
                }
              />
            </Grid>
            <Grid item xs={6}>
              <TextField
                label="University"
                fullWidth
                variant="standard"
                value={resumeDetails.education.university}
                onChange={(e) =>
                  setResumeDetails({
                    ...resumeDetails,
                    education: {
                      ...resumeDetails.education,
                      university: e.target.value,
                    },
                  })
                }
              />
            </Grid>
            <Grid item xs={3}>
              <TextField
                label="Location"
                fullWidth
                variant="standard"
                value={resumeDetails.education.location}
                onChange={(e) =>
                  setResumeDetails({
                    ...resumeDetails,
                    education: {
                      ...resumeDetails.education,
                      location: e.target.value,
                    },
                  })
                }
              />
            </Grid>
            <Grid item xs={3}>
              <TextField
                label="Year"
                fullWidth
                variant="standard"
                value={resumeDetails.education.year}
                onChange={(e) =>
                  setResumeDetails({
                    ...resumeDetails,
                    education: {
                      ...resumeDetails.education,
                      year: e.target.value,
                    },
                  })
                }
              />
            </Grid>
          </Grid>

          {/* --- Experience --- */}
          <h3>Professional Experience</h3>
          <Grid container spacing={2} sx={{ mb: 2 }}>
            <Grid item xs={6}>
              <TextField
                label="Job Role"
                fullWidth
                variant="standard"
                value={resumeDetails.experience.jobrole}
                onChange={(e) =>
                  setResumeDetails({
                    ...resumeDetails,
                    experience: {
                      ...resumeDetails.experience,
                      jobrole: e.target.value,
                    },
                  })
                }
              />
            </Grid>
            <Grid item xs={6}>
              <TextField
                label="Company"
                fullWidth
                variant="standard"
                value={resumeDetails.experience.company}
                onChange={(e) =>
                  setResumeDetails({
                    ...resumeDetails,
                    experience: {
                      ...resumeDetails.experience,
                      company: e.target.value,
                    },
                  })
                }
              />
            </Grid>
            <Grid item xs={6}>
              <TextField
                label="Location"
                fullWidth
                variant="standard"
                value={resumeDetails.experience.location}
                onChange={(e) =>
                  setResumeDetails({
                    ...resumeDetails,
                    experience: {
                      ...resumeDetails.experience,
                      location: e.target.value,
                    },
                  })
                }
              />
            </Grid>
            <Grid item xs={6}>
              <TextField
                label="Duration"
                fullWidth
                variant="standard"
                value={resumeDetails.experience.duration}
                onChange={(e) =>
                  setResumeDetails({
                    ...resumeDetails,
                    experience: {
                      ...resumeDetails.experience,
                      duration: e.target.value,
                    },
                  })
                }
              />
            </Grid>
          </Grid>

          {/* --- Skills --- */}
          <h3>Skills</h3>
          <Box sx={{ mb: 2 }}>
            <Stack direction="row" spacing={2} alignItems="center">
              <TextField
                label="Add Skill"
                variant="standard"
                value={newSkill}
                onChange={(e) => setNewSkill(e.target.value)}
              />
              <Button onClick={addSkill} variant="contained">
                Add
              </Button>
            </Stack>
            <div>
              {resumeDetails.skills.map((item, index) => (
                <Button
                  key={index}
                  variant="outlined"
                  size="small"
                  sx={{ m: 1 }}
                  onClick={() => deleteSkill(index)}
                >
                  {item} ❌
                </Button>
              ))}
            </div>
          </Box>

          {/* --- Summary --- */}
          <h3>Summary</h3>
          <TextField
            fullWidth
            multiline
            rows={4}
            label="Write a short summary"
            variant="standard"
            value={resumeDetails.summary}
            onChange={(e) =>
              setResumeDetails({ ...resumeDetails, summary: e.target.value })
            }
          />

          {/* --- Save Button --- */}
          <Box sx={{ mt: 3, textAlign: "right" }}>
            <Button
              onClick={updateResume}
              variant="contained"
              disabled={loading}
              startIcon={loading ? <CircularProgress size={20} /> : null}
            >
              {loading ? "Saving..." : "Save Changes"}
            </Button>
          </Box>
        </Box>
      </Modal>
    </div>
  );
};

export default Edit;
