const API_BASE =
  (import.meta.env.VITE_API_BASE_URL as string | undefined) || 'http://localhost:3000/api/v1';

export interface PublicJobOpening {
  jobId: number;
  slug: string;
  title: string;
  department: string;
  location: string;
  employmentType: string;
  experience: string;
  salaryRange: string | null;
  summary: string;
  responsibilities: string[];
  requiredSkills: string[];
  applyEmail: string | null;
  sortOrder: number;
  isActive: boolean;
}

export async function fetchActiveJobOpenings(): Promise<PublicJobOpening[]> {
  try {
    const res = await fetch(`${API_BASE}/careers/jobs?limit=100`);
    if (!res.ok) {
      return [];
    }
    const data = (await res.json()) as { items?: PublicJobOpening[] };
    return Array.isArray(data?.items) ? data.items : [];
  } catch {
    return [];
  }
}
