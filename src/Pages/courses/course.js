import React, { useState, useEffect } from "react";
import {
  Container,
  Typography,
  Box,
  TextField,
  Select,
  MenuItem,
  Tabs,
  Tab,
  Grid,
  Card,
  CardContent,
  CardActions,
  Button,
} from "@mui/material";
import SearchIcon from "@mui/icons-material/Search";
import LiveTvIcon from "@mui/icons-material/LiveTv";
import PushPinIcon from "@mui/icons-material/PushPin";
import CloudDownloadOutlinedIcon from "@mui/icons-material/CloudDownloadOutlined";
import Swal from "sweetalert2";
import Header from "../../Components/Header/header";
import Footer from "../../Components/Footer/footer";
export default function CoursesList() {
  const [courses, setCourses] = useState([]);
  const [filteredCourses, setFilteredCourses] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [sortBy, setSortBy] = useState("Popular Class");
  const [selectedTab, setSelectedTab] = useState(0);

  // 🔹 استرجاع المستخدم الحالي من localStorage
  const storedUser = JSON.parse(localStorage.getItem("user"));

  const currentUser = {
    id: storedUser?.id || 1, // fallback 1 إذا مش موجود
  };
  console.log(currentUser);

  // 🔹 جلب الكورسات عند تحميل الصفحة
  useEffect(() => {
    fetch("http://127.0.0.1:8000/api/courses")
      .then((res) => res.json())
      .then((data) => {
        setCourses(data);
        setFilteredCourses(data);
      })
      .catch((err) => console.error("Error fetching courses:", err));
  }, []);

  // 🔹 البحث
  useEffect(() => {
    let result = [...courses];

    if (searchTerm) {
      result = result.filter((course) =>
        course.title.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    if (sortBy === "Newly Added") {
      result = result.sort(
        (a, b) => new Date(b.created_at) - new Date(a.created_at)
      );
    }

    setFilteredCourses(result);
  }, [searchTerm, sortBy, courses]);

  // 🔹 التسجيل في كورس
  const handleEnroll = async (courseId) => {
    try {
      const response = await fetch(
        `http://127.0.0.1:8000/api/courses/${courseId}/subscribe`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            user_id: currentUser.id,
          }),
        }
      );

      if (!response.ok) {
        throw new Error("فشل في التسجيل بالكورس");
      }

      Swal.fire({
        icon: "success",
        title: "تم التسجيل بنجاح 🎉",
        text: "لقد انضممت إلى الكورس!",
      });
    } catch (error) {
      Swal.fire({
        icon: "error",
        title: "خطأ",
        text: error.message,
      });
    }
  };

  return (
    <>
      <Header />

      <Container sx={{ my: 4 }}>
        <Typography
          variant="h4"
          fontWeight="bold"
          align="center"
          sx={{
            my: 10,
            color: "#003F7D",
            fontSize: { xs: "28px", sm: "36px", md: "44px", lg: "53px" },
          }}
        >
          Courses <span style={{ color: "#FF8B36" }}>List</span>
        </Typography>

        {/* البحث + الترتيب */}
        <Box
          display="flex"
          justifyContent="space-between"
          alignItems="center"
          mb={2}
        >
          <Box
            display="flex"
            alignItems="center"
            sx={{
              width: "40%",
              borderRadius: "8px",
              bgcolor: "#F5F5F5",
              p: 1,
            }}
          >
            <SearchIcon sx={{ mr: 1, color: "gray" }} />
            <TextField
              variant="standard"
              placeholder="Search The Course Here"
              fullWidth
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              InputProps={{ disableUnderline: true }}
            />
          </Box>
          <Select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            variant="outlined"
          >
            <MenuItem value="Popular Class">Popular Class</MenuItem>
            <MenuItem value="Newly Added">Newly Added</MenuItem>
          </Select>
        </Box>

        {/* Tabs */}
        <Tabs
          value={selectedTab}
          onChange={(_, newValue) => setSelectedTab(newValue)}
          centered
        >
          <Tab label="All" />
          <Tab label="Opened" />
          <Tab label="Coming Soon" />
          <Tab label="Archived" />
        </Tabs>

        {/* عرض الكورسات */}
        <Grid container spacing={3} sx={{ marginTop: 3 }}>
          {filteredCourses.map((course) => (
            <Grid item xs={12} sm={6} md={4} xl={3} key={course.id}>
              <Card
                sx={{
                  backgroundColor: "#003F7D",
                  color: "white",
                  borderRadius: 3,
                  marginBottom: "50px",
                  overflow: "visible",
                }}
                data-aos="fade-up"
                data-aos-delay="100"
              >
                {/* صورة */}
                <Box sx={{ textAlign: "center", padding: "20px 16px 0" }}>
                  <Box
                    component="img"
                    src={course.image || "/static/media/Logo.cd4b2a3fe5d9fd103ab0.png"}
                    alt={`${course.title} logo`}
                    sx={{
                      width: { xs: "70px", lg: "90px" },
                      height: { xs: "70px", lg: "90px" },
                      objectFit: "contain",
                    }}
                  />
                </Box>

                {/* المحتوى الأبيض */}
                <Box
                  sx={{
                    backgroundColor: "white",
                    padding: 2,
                    borderRadius: 3,
                    margin: "0 auto",
                    width: "80%",
                    transform: "translateY(20%)",
                  }}
                >
                  <CardContent sx={{ width: "100%" }}>
                    <Typography
                      variant="h6"
                      align="center"
                      sx={{
                        fontWeight: "bold",
                        color: "#171725",
                        fontSize: 24,
                      }}
                    >
                      {course.title}
                    </Typography>
                    <Typography
                      variant="body2"
                      align="center"
                      sx={{ marginTop: "2px", color: "#003366" }}
                    >
                      {course.description}
                    </Typography>
                  </CardContent>

                  {/* أزرار */}
                  <CardActions
                    sx={{ justifyContent: "center", flexDirection: "row" }}
                  >
                    <Button
                      size="small"
                      variant="contained"
                      sx={{
                        backgroundColor: "#FFf",
                        color: "#575757",
                        border: "1px solid #F98149",
                        fontSize: 12,
                        borderRadius: "8px",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-around",
                      }}
                    >
                      <LiveTvIcon sx={{ color: "#F98149", pr: "4px" }} />
                      Live Demo
                    </Button>
                    <Button
                      size="small"
                      variant="contained"
                      sx={{
                        backgroundColor: "#FFf",
                        color: "#575757",
                        border: "1px solid #F98149",
                        fontSize: 12,
                        borderRadius: "8px",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-around",
                      }}
                      onClick={() => handleEnroll(course.id)} // ← تفعيل التسجيل
                    >
                      <PushPinIcon sx={{ color: "#F98149", pr: "3px" }} />
                      Enroll Now
                    </Button>
                  </CardActions>

                  <CardActions sx={{ justifyContent: "center" }}>
                    <Button
                      size="small"
                      variant="contained"
                      sx={{
                        backgroundColor: "#F98149",
                        color: "#fff",
                        border: "1px solid #F98149",
                        fontSize: 12,
                        borderRadius: "8px",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-around",
                      }}
                    >
                      <CloudDownloadOutlinedIcon sx={{ pr: "3px" }} />
                      Download Curriculum
                    </Button>
                  </CardActions>
                </Box>
              </Card>
            </Grid>
          ))}
        </Grid>
      </Container>
      <Footer />
    </>
  );
}
