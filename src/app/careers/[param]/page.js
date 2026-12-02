
import { notFound } from "next/navigation";
import jobs from "@/data/jobsData";
import { CAREERS_DATA } from "@/data/careersData";
import CareerDetails from "@/views/CareerDetails";
import JobSingle from "@/views/JobSingle";

export const dynamicParams = false;

export function generateStaticParams() {
  const careerParams = CAREERS_DATA.map((career) => ({
    param: career.slug,
  }));

  const jobParams = Object.keys(jobs).map((jobId) => ({
    param: jobId,
  }));

  return [...careerParams, ...jobParams];
}

export async function generateMetadata({ params }) {
  const { param } = await params;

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

  notFound();
}

export default async function CareerDynamicPage({ params }) {
  const { param } = await params;

  if (Object.prototype.hasOwnProperty.call(jobs, param)) {
    return <CareerDetails jobId={param} />;
  }

  const career = CAREERS_DATA.find(
    (item) => item.slug === param
  );

  if (!career) notFound();

  return <JobSingle slug={param} />;
}
