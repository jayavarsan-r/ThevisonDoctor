/**
 * Academy mentors and faculty other than the lead clinician.
 * Supplied by the Academy (Nov 2026). Shown in the "Faculty" row on /about.
 */
export interface Mentor {
  id: string;
  name: string;
  credentials: string;
  /** Short title line shown under the name. */
  title: string;
  /** Role at The Vision Doctor Academy. */
  academyRole: string;
  bio: string[];
  photo?: string;
}

export const mentors: Mentor[] = [
  {
    id: "s-kalpana",
    name: "Dr. S. Kalpana",
    credentials: "MBBS, DO",
    title: "Ophthalmic Surgeon | Medical Retina Consultant | Founder, Aradhana Eye Care Hospital",
    academyRole: "Senior Clinical Mentor & Faculty",
    bio: [
      "Dr. S. Kalpana is an experienced ophthalmic surgeon and Medical Retina Consultant with over 19 years of expertise in comprehensive eye care. As the Founder of Aradhana Eye Care Hospital, she brings extensive clinical knowledge and practical experience to the field of ophthalmology.",
      "As a Mentor and Faculty Member at The Vision Doctor Academy, she plays an integral role in guiding and training students enrolled in the academy's academic and clinical programs. Through her mentorship, she aims to strengthen students' clinical understanding, enhance their professional competencies, and inspire the next generation of eye care professionals.",
    ],
    photo: "/images/dr-s-kalpana.jpg",
  },
];
