import Navbar from "../Components/Navbar";
import Footer from "../Components/Footer";
import { useLoaderData, useParams } from "react-router";
import SkillsDetailsCard from "./SkillsDetailsCard";
import { useEffect, useState } from "react";
import ScrollToTop from "../Components/ScrollToTop";

const SkillDetails = () => {
  const [allSkill, setAllSkills] = useState([]);

  const skills = useLoaderData();
  const { id } = useParams();

  useEffect(() => {
    const skillsDetails = skills.find((skill) => skill.skillId == id);
    setAllSkills(skillsDetails);
  }, [id, skills]);

  return (
    <div>
      <ScrollToTop />
      <Navbar></Navbar>
      <SkillsDetailsCard allSkill={allSkill}></SkillsDetailsCard>
      <Footer></Footer>
    </div>
  );
};

export default SkillDetails;
