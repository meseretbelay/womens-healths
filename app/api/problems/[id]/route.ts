import { NextResponse } from "next/server";

export async function GET(
  request: Request,
  context: any // ✅ simpler and compatible with Netlify build
) {
  const { id } = await context.params; // await params (since it's a Promise in Next 15+)

  const problemSolutions: Record<
    string,
    { problem: string; solution: string }
  > = {
    dysmenorrhea: {
      problem: "Dysmenorrhea (Painful periods)",
      solution:
        "Take pain relief medication, apply heat, rest, and consider gentle exercise.",
    },
    menorrhagia: {
      problem: "Menorrhagia (Heavy bleeding)",
      solution:
        "Consult your doctor, track bleeding, and maintain a diet rich in iron.",
    },
    amenorrhea: {
      problem: "Amenorrhea (Absence of periods)",
      solution:
        "Check hormone levels, manage stress, and consult a healthcare provider.",
    },
    pms: {
      problem: "PMS and PMDD (Mood and hormonal imbalance)",
      solution:
        "Exercise, eat a balanced diet, and manage stress with relaxation techniques.",
    },
    irregularcycles: {
      problem: "Irregular cycles due to stress, poor nutrition, or illness",
      solution: "Track your cycle, reduce stress, and maintain healthy habits.",
    },
  };

  const data = problemSolutions[id.toLowerCase()];

  if (data) {
    return NextResponse.json(data);
  } else {
    return NextResponse.json({ message: "Solution not available." }, { status: 404 });
  }
}
