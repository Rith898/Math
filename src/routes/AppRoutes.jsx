import { Routes, Route } from "react-router-dom";

import Home        from "../pages/Home";
import Lessons     from "../pages/Lessons";
import LessonDetail from "../pages/LessonDetail";
import Videos      from "../pages/Videos";
import Quiz        from "../pages/Quiz";
import Login       from "../pages/Login";
import Register    from "../pages/Register";
import PdfLibrary  from "../pages/PdfLibrary";

import Dashboard     from "../pages/admin/Dashboard";
import ManageLessons from "../pages/admin/ManageLessons";
import ManageVideos  from "../pages/admin/ManageVideos";
import ManageQuiz    from "../pages/admin/ManageQuiz";

export default function AppRoutes() {
  return (
    <Routes>
      <Route path="/"              element={<Home />} />
      <Route path="/lessons"       element={<Lessons />} />
      <Route path="/lessons/:id"   element={<LessonDetail />} />
      <Route path="/videos"        element={<Videos />} />
      <Route path="/quiz"          element={<Quiz />} />
      <Route path="/pdfs"          element={<PdfLibrary />} />
      <Route path="/login"         element={<Login />} />
      <Route path="/register"      element={<Register />} />

      <Route path="/admin"               element={<Dashboard />} />
      <Route path="/admin/lessons"       element={<ManageLessons />} />
      <Route path="/admin/videos"        element={<ManageVideos />} />
      <Route path="/admin/quiz"          element={<ManageQuiz />} />
    </Routes>
  );
}
