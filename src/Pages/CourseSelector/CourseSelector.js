import React, { useState } from "react";
import {
  Box,
  Container,
  Typography,
  Button,
  Grid,
} from "@mui/material";
import {
  School,
  Engineering,
  Code,
  Person,
} from "@mui/icons-material";
import { useNavigate } from "react-router-dom";
import Header from "../../Components/Header/header";
import Footer from "../../Components/Footer/footer";

const steps = [
  {
    key: "status",
    question: "Welcome! Let us know your current status?",
    options: [
      { label: "Looking For Job", value: "job", icon: <Person fontSize="large" /> },
      { label: "IT → Non-IT Shift", value: "shift", icon: <Engineering fontSize="large" /> },
      { label: "Upskill", value: "upskill", icon: <School fontSize="large" /> },
    ],
  },
  {
    key: "field",
    question: "Select the field you’re interested in",
    options: [
      { label: "IT Field", value: "it" },
      { label: "Non-IT Field", value: "non-it" },
    ],
  },
  {
    key: "coding",
    question: "IT Field, then what do you prefer now?",
    showIf: (answers) => answers.field === "it",
    options: [
      { label: "Coding", value: "yes", icon: <Code fontSize="large" /> },
      { label: "No Coding", value: "no" },
    ],
  },
  {
    key: "path",
    question: "Wow, you chose coding. What’s next?",
    showIf: (answers) => answers.coding === "yes",
    options: [
      { label: "Frontend", value: "frontend" },
      { label: "Backend", value: "backend" },
      { label: "Full Stack", value: "fullstack" },
    ],
  },
  {
    key: "finish",
    question: "Excellent! Click next to get into",
    options: [
      { label: "Next", value: "done", color: "warning" },
    ],
  },
];

const CourseSelector = () => {
  const [answers, setAnswers] = useState({});
  const [visibleSteps, setVisibleSteps] = useState([0]); // أول سؤال فقط
  const navigate = useNavigate();

  const handleAnswer = (stepIndex, option) => {
    const step = steps[stepIndex];
    const newAnswers = { ...answers, [step.key]: option.value };
    setAnswers(newAnswers);

    // لو المستخدم اختار Non-IT Field → اظهر آخر سؤال مباشرة
    if (step.key === "field" && option.value === "non-it") {
      setVisibleSteps((prev) =>
        prev.includes(steps.length - 1)
          ? prev
          : [...prev, steps.length - 1]
      );
      return;
    }

    // لو المستخدم اختار No Coding → اظهر آخر سؤال مباشرة
    if (step.key === "coding" && option.value === "no") {
      setVisibleSteps((prev) =>
        prev.includes(steps.length - 1)
          ? prev
          : [...prev, steps.length - 1]
      );
      return;
    }

    // عادي: أظهر السؤال التالي إذا متوفر
    const nextIndex = stepIndex + 1;
    if (steps[nextIndex]) {
      const nextStep = steps[nextIndex];
      if (!nextStep.showIf || nextStep.showIf(newAnswers)) {
        setVisibleSteps((prev) =>
          prev.includes(nextIndex) ? prev : [...prev, nextIndex]
        );
      }
    }
  };

  const handleNext = () => {
    // عند الضغط على Next → انتقل لصفحة الكورسات مع الإجابات
    navigate("/courses", { state: { answers } });
  };

  return (
    <>
      <Header />
    
    <Box sx={{  py: 5, minHeight: "100vh" }}  data-aos="fade-up" data-aos-delay="100">
      <Container maxWidth="md">
        {/* العنوان */}
        <Typography
          variant="h4"
          align="center"
          sx={{ fontWeight: "bold", color: "#0A468A", mb: 3 }}
        >
          Choose The <span style={{ color: "#FF7324" }}>Course</span>
        </Typography>

        {/* صندوق الأسئلة */}
        <Box
          sx={{
            backgroundColor: "#0A468A",
            borderRadius: 3,
            p: { xs: 2, md: 4 },
            display: "flex",
            flexDirection: "column",
            gap: 5,
          }}
        >
          {visibleSteps.map((stepIndex) => {
            const step = steps[stepIndex];
            return (
              <Box key={step.key}>
                {/* السؤال مع الشعار */}
                <Box sx={{ display: "flex", alignItems: "flex-start", gap: 1, mb: 2 }}>
                  {/* اللوجو داخل دائرة */}
                  <Box
                    sx={{
                      width: 50,
                      height: 50,
                      borderRadius: "50%",
                      backgroundColor: "#fff",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      flexShrink: 0,
                      boxShadow: 1,
                    }}
                  >
                    <img
                      src="/static/media/Logo.cd4b2a3fe5d9fd103ab0.png"
                      alt="EZY logo"
                      style={{
                        width: "70%",
                        height: "70%",
                        objectFit: "contain",
                      }}
                    />
                  </Box>

                  {/* الفقاعة الخاصة بالنص */}
                  <Box
                    sx={{
                      backgroundColor: "#fff",
                      borderRadius: 2,
                      px: 2,
                      py: 1,
                      display: "inline-block",
                      maxWidth: "80%",
                    }}
                  >
                    <Typography>{step.question}</Typography>
                  </Box>
                </Box>

                {/* الأجوبة */}
                <Grid container spacing={2}>
                  {step.options.map((option, i) => (
                    <Grid item key={i}>
                      <Button
                        onClick={() =>
                          option.value === "done"
                            ? handleNext()
                            : handleAnswer(stepIndex, option)
                        }
                        sx={{
                          width: 120,
                          height: 100,
                          backgroundColor:
                            option.color === "warning" ? "#FF7324" : "#fff",
                          color:
                            option.color === "warning" ? "#fff" : "#0A468A",
                          borderRadius: 2,
                          boxShadow: 2,
                          display: "flex",
                          flexDirection: "column",
                          justifyContent: "center",
                          alignItems: "center",
                          textTransform: "none",
                          fontWeight: "bold",
                          "&:hover": {
                            backgroundColor:
                              option.color === "warning" ? "#e55f10" : "#FF7324",
                            color: "#fff",
                          },
                        }}
                      >
                        {option.icon && <Box mb={1}>{option.icon}</Box>}
                        {option.label}
                      </Button>
                    </Grid>
                  ))}
                </Grid>
              </Box>
            );
          })}
        </Box>
      </Container>
    </Box>

    <Footer />
    </>
  );
};

export default CourseSelector;
