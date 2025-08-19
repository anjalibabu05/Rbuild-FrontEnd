import React, { useState } from 'react'
import Button from '@mui/material/Button';
import Stack from '@mui/material/Stack';
import { RiFileDownloadLine, RiFileHistoryLine } from "react-icons/ri";
import Paper from '@mui/material/Paper';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Link from '@mui/material/Link';
import Divider from '@mui/material/Divider';
import Edit from "./Edit";
import { jsPDF } from 'jspdf';
import html2canvas from 'html2canvas';
import { addResumeHistoryAPI } from '../services/allAPIs';

const Preview = ({ formData }) => {
  const [resumeId, setResumeId] = useState("");
  const [downloadStatus, setDownloadStatus] = useState(false);

  const { personalData, education, experience, skills, summary } = formData;

  const [updateData,setUpdateData]=useState(false)
  const downloadPDF = async () => {
    const input = document.getElementById("result");
    const canvas = await html2canvas(input, { scale: 2 });
    const imgdata = canvas.toDataURL('image/png');

    const pdf = new jsPDF("p", "mm", "a4");
    const pdfwidth = pdf.internal.pageSize.getWidth();
    const pdfheight = (canvas.height * pdfwidth) / canvas.width;

    pdf.addImage(imgdata, 'PNG', 0, 0, pdfwidth, pdfheight);
    pdf.save("Resume.pdf");

    const handleUpdateData=(data)=>{
      setUpdateData(data);
    };
    // save history
    try {
      const result = await addResumeHistoryAPI(formData);
      console.log(result);
      setResumeId(result.data.id);
      setDownloadStatus(true); // ✅ Show Edit only after download
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <div>
      <Stack direction="row" spacing={2} sx={{ justifyContent: "flex-end", alignItems: "center" }}>
        <Link href={'./history'}>
          <Button><RiFileHistoryLine className='fs-3' /></Button>
        </Link>

        {/* ✅ Show Edit button only after download */}
        {downloadStatus && <Edit resumeId={resumeId} onUpdate={handleUpdateData} />}

        {/* ✅ Show Download button only if not downloaded */}
        {!downloadStatus && (
          <Button onClick={downloadPDF}>
            <RiFileDownloadLine className='fs-3' />
          </Button>
        )}
      </Stack>

      <Box sx={{
        display: 'flex',
        flexWrap: 'wrap',
        '& > :not(style)': {
          m: 1,
          width: 700,
          p: 5,
          mt: 5,
          borderRadius: 2
        },
      }}>
        <Paper elevation={7} id="result">
         {
          updateData ?  <Typography variant="h3" component="h2" align='center'>
            {updateData.personalData.name}
          </Typography>:
           <Typography variant="h3" component="h2" align='center'>
            {formData.personalData.name}
          </Typography>
         }
          <Typography variant="subtitle1" color='#2979ff' component="h2" align='center'>
            {personalData.jobTitle}
          </Typography>
          <Typography variant='body2' align='center' mb={3}>
            {personalData.email} | {personalData.phoneNumber} | {personalData.location}
          </Typography>
          <Typography variant='body2' align='center' mb={3}>
            <Link href={personalData.github} target="_blank">GitHub</Link> |
            <Link href={personalData.linkedin} target="_blank">LinkedIn</Link> |
            <Link href={personalData.portfolio} target="_blank">Portfolio</Link>
          </Typography>

          {/* summary */}
          <Divider>Summary</Divider>
          <Typography variant='body2' align='center' mb={3}>
            {summary}
          </Typography>

          {/* education */}
          <Divider>Education</Divider>
          <Typography variant='h4' align='center' mb={2}>
            {education.course}
          </Typography>
          <Typography variant='body2' align='center' mb={2}>
            {education.college} | {education.university} | {education.year}
          </Typography>

          {/* exp */}
          <Divider>Professional Experience</Divider>
          <Typography variant='h4' align='center' mb={3}>
            {experience.jobRole}
          </Typography>
          <Typography variant='body2' align='center' mb={2}>
            {experience.company} | {experience.location} | {experience.duration}
          </Typography>

          {/* skills */}
          <Divider>Skills</Divider>
          <Stack direction={'row'} justifyContent={'space-evenly'} sx={{ flexWrap: "wrap" }} spacing={{ xs: 1, sm: 2 }}>
            {skills.map((item, index) => (
              <div className='mt-3' key={index}>
                <Button variant="contained">{item}</Button>
              </div>
            ))}
          </Stack>
        </Paper>
      </Box>
    </div>
  )
}

export default Preview;
