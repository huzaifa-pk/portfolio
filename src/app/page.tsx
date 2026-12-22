import PortfolioShell from "@/components/PortfolioShell";
import { getVercelProjects } from "@/lib/vercelProjects";

// Revalidate server-fetched Vercel projects every hour (ISR)
export const revalidate = 3600;

export default async function Page() {
  const vercelProjects = await getVercelProjects();
  return <PortfolioShell vercelProjects={vercelProjects} />;
}
