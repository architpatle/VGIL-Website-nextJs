import jobs from "@/data/jobsData";
import { CAREERS_DATA } from "@/data/careersData";
import CareerDetails from "@/views/CareerDetails";
import JobSingle from "@/views/JobSingle";

export async function generateMetadata({ params }) {
  const { param } = await params;

  // Check whether this is a job ID
  const job = jobs[param];

  if (job) {
    const description = Array.isArray(job.description)
      ? job.description[0]
      : job.description;

    return {
      title: `${job.title} | Careers at VGIL`,
      description:
        description ||
        `Explore the ${job.title} career opportunity at Virtual Galaxy Infotech.`,
      alternates: {
        canonical: `/careers/${param}`,
      },
    };
  }

  // Check whether this is a career page slug
  const career = CAREERS_DATA.find(
    (item) => item.slug === param
  );

  if (career) {
    return {
      title: `${career.title} | Careers at VGIL`,
      description: career.description,
      alternates: {
        canonical: `/careers/${param}`,
      },
    };
  }

  return {
    title: "Career Opportunity | VGIL",
    description:
      "Explore career opportunities at Virtual Galaxy Infotech.",
  };
}

export default async function CareerDynamicPage({ params }) {
  const { param } = await params;

  const isJobId = Object.prototype.hasOwnProperty.call(jobs, param);

  if (isJobId) {
    return <CareerDetails jobId={param} />;
  }

  return <JobSingle slug={param} />;
}