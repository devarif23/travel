import { Route, Routes } from "react-router";
import Home from "../views/Home";
import Layout from "../components/Layout";
import Blog from "../views/Blog";
import Packages from "../views/Packages";
import Testimonial from "../views/Testimonial";
import Contact from "../views/Contact";

const AppRouters = () => {
  return (
    <>
      <Routes>
        <Route element={<Layout></Layout>}>
          <Route path="/" element={<Home />} />
          <Route path="/packages" element={<Packages />} />
          <Route path="/testimonial" element={<Testimonial />} />
          <Route path="/blog" element={<Blog />} />
          <Route path="/contact" element={<Contact />} />
        </Route>
      </Routes>
    </>
  );
};

export default AppRouters;
