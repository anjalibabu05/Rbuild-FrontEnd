import React from "react";
import Stack from "@mui/material/Stack";
import Button from "@mui/material/Button";
import Paper from "@mui/material/Paper";
import Box from "@mui/material/Box";
import { BsFileEarmarkArrowDown } from "react-icons/bs";
import { FaHistory } from "react-icons/fa";
import Typography from "@mui/material/Typography";
import Link from "@mui/material/Link";
import { Divider } from "@mui/material";
import { MdDelete } from "react-icons/md";
const History = () => {
  return (
    <div>
      <Typography variant="h4" my={3} align="center">
        Resume Downloaded History
      </Typography>
      <Stack>
        <Paper elevation={7} sx={{ width: 400, p: 5, m: 3 }}>
          <Button>
            <MdDelete color="red" fontSize={"26px"} />
          </Button>
          <Typography variant="h3" component="h2" align="center">
            Full Name
          </Typography>
          <Typography variant="subtitle1" color="#5f97f7ff" align="center">
            Full Stack Developer
          </Typography>
          <Typography variant="body2" color="#5f97f7ff" align="center">
            User@gmail.com | 7868978654 | Kochi
          </Typography>
          <Typography variant="body2" color="#5f97f7ff" align="center">
            <Link>Github |</Link>
            <Link> linkedIn |</Link>
            <Link> Portfolio</Link>
          </Typography>
          <Typography>
            <Divider>Summary</Divider>
            <Typography>
              I m a Professional Full Stack Developer with hands on Experience
              in react, node ... etc
            </Typography>
            {/* education */}
            <Divider>Education</Divider>
            <Typography variant="body2" align="center">
              Course
            </Typography>
            <Typography variant="body2" align="center">
              College | University | Duration{" "}
            </Typography>
            <Divider>Professional Experience </Divider>
            <Typography variant="body2" align="center">
              Company | Location | Duration{" "}
            </Typography>
          </Typography>
          {/* skills */}
          <Divider>Skills</Divider>
          <Stack direction={"row"} justifyContent={"space-evenly"}>
            <Button variant="outlined">HTML</Button>
          </Stack>
        </Paper>
      </Stack>
    </div>
  );
};

export default History;