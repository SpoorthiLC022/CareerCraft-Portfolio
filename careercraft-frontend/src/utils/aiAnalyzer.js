import { analyzeResumeLocal } from "./resumeStorage";

const getApiBaseUrl = () => {
  const configured = import.meta.env?.VITE_API_URL;
  if (configured) return configured.replace(/\/+$/, "");
  if (typeof window !== "undefined" && window.location.hostname === "localhost") {
    return "http://localhost:5000";
  }
  return "";
};

export async function checkBackendHealth() {
  const baseUrl = getApiBaseUrl();
  if (!baseUrl) return { ok: false, reason: "VITE_API_URL not configured" };

  const res = await fetch(`${baseUrl}/api/health`);
  if (!res.ok) throw new Error(`Health check failed (${res.status})`);
  return res.json();
}

export async function analyzeResume(resumeData) {
  const payload = {
    name: (resumeData?.personal?.name ?? resumeData?.name ?? "").trim(),
    summary: (resumeData?.summary ?? "").trim(),
    skills: Array.isArray(resumeData?.skills) ? resumeData.skills : [],
    experience: Array.isArray(resumeData?.experience) ? resumeData.experience : [],
    education: Array.isArray(resumeData?.education) ? resumeData.education : [],
    projects: Array.isArray(resumeData?.projects) ? resumeData.projects : [],
  };

  const baseUrl = getApiBaseUrl();
  if (!baseUrl) {
    return { ...analyzeResumeLocal(resumeData), source: "local-fallback" };
  }

  try {
    const response = await fetch(`${baseUrl}/api/analyze-resume`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });

    const data = await response.json().catch(() => ({}));
    if (!response.ok) {
      throw new Error(data.error || `Backend returned status ${response.status}`);
    }

    return { ...data, source: "backend-api" };
  } catch (error) {
    if (error.message && !error.message.includes("Failed to fetch") && !error.message.includes("NetworkError")) {
      throw error;
    }
    console.warn("Backend analyzer unreachable, falling back to local rule-based analyzer:", error.message);
    return { ...analyzeResumeLocal(resumeData), source: "local-fallback" };
  }
}
