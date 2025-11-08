import { NextResponse } from "next/server";

const problems = [
  {
    id: "dysmenorrhea",
    problem: "Dysmenorrhea (Painful periods)",
    solution:
      "Take pain relief medication, apply heat, rest, and consider gentle exercise.",
  },
  {
    id: "menorrhagia",
    problem: "Menorrhagia (Heavy bleeding)",
    solution:
      "Consult your doctor, track bleeding, and maintain a diet rich in iron.",
  },
  {
    id: "amenorrhea",
    problem: "Amenorrhea (Absence of periods)",
    solution:
      "Check hormone levels, manage stress, and consult a healthcare provider.",
  },
  {
    id: "pms",
    problem: "PMS and PMDD (Mood and hormonal imbalance)",
    solution:
      "Exercise, eat a balanced diet, and manage stress with relaxation techniques.",
  },
  {
    id: "irregularcycles",
    problem:
      "Irregular cycles due to stress, poor nutrition, or illness",
    solution:
      "Track your cycle, reduce stress, and maintain healthy habits.",
  },
];

export async function GET(
  request: Request,
  { params }: { params: { id: string } }
) {
  const problem = problems.find(
    (p) => p.id.toLowerCase() === params.id.toLowerCase()
  );

  if (!problem) {
    return NextResponse.json({ message: "Problem not found" }, { status: 404 });
  }

  return NextResponse.json(problem);
}
