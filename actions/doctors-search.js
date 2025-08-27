"use server";

import { db } from "@/lib/prisma";

export async function searchDoctors({ name = "", specialty = "" }) {
  try {
    const doctors = await db.user.findMany({
      where: {
        role: "DOCTOR",
        verificationStatus: "VERIFIED",
        name: {
          contains: name,
          mode: "insensitive", // case-insensitive search
        },
        ...(specialty && { specialty }), // filter if specialty is selected
      },
      orderBy: {
        name: "asc",
      },
    });

    // Get rating stats
    const doctorsWithRatings = await Promise.all(
      doctors.map(async (doctor) => {
        const ratings = await db.rating.findMany({
          where: { doctorId: doctor.id },
          select: { rating: true },
        });

        let averageRating = 0;
        let totalRatings = ratings.length;

        if (totalRatings > 0) {
          const sum = ratings.reduce((acc, r) => acc + r.rating, 0);
          averageRating = Math.round((sum / totalRatings) * 10) / 10;
        }

        return {
          ...doctor,
          averageRating,
          totalRatings,
        };
      })
    );

    return { doctors: doctorsWithRatings };
  } catch (error) {
    console.error("Failed to search doctors:", error);
    return { error: "Failed to search doctors" };
  }
}
