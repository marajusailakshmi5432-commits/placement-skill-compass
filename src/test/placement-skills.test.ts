import { describe, expect, it } from "vitest";
import { placementSkills, skillLearning } from "@/lib/placement-skills";
import type { Skill } from "@/lib/skillpulse";

describe("placement skill categories and sources", () => {
  it("keeps generated college and industry skills in supported checklist categories", () => {
    const skills = placementSkills("Data Analyst", "data-analyst");
    const categories = ["technical", "fundamentals", "tools", "soft"];

    expect(skills.some((skill) => skill.source === "College")).toBe(true);
    expect(skills.some((skill) => skill.source === "Industry")).toBe(true);
    expect(skills.every((skill) => categories.includes(skill.category))).toBe(true);
  });

  it("keeps legacy checklist categories valid while labeling academic skills", () => {
    const legacy: Skill[] = [
      { id: "legacy-tech", name: "Programming Basics", category: "technical", tip: "Revise." },
      { id: "legacy-tool", name: "Git", category: "tools", tip: "Practice." },
      { id: "legacy-soft", name: "Communication", category: "soft", tip: "Prepare." },
    ];
    const skills = placementSkills("Software Developer", "software", legacy);

    expect(skills.find((skill) => skill.id === "legacy-tech")?.source).toBe("College");
    expect(skills.find((skill) => skill.id === "legacy-tech")?.category).toBe("fundamentals");
    expect(skills.find((skill) => skill.id === "legacy-tool")?.category).toBe("tools");
    const collegeSkill = skills.find((skill) => skill.source === "College");
    expect(collegeSkill).toBeDefined();
    if (collegeSkill) expect(skillLearning(collegeSkill, "Software Developer").source).toBe("College");
  });
});