const API_BASE = (process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000").replace(/\/$/, "") + "/api";

export async function fetchApi(endpoint: string, options: RequestInit = {}) {
  const defaultHeaders: Record<string, string> = {
    "Content-Type": "application/json",
  };

  const res = await fetch(`${API_BASE}${endpoint}`, {
    ...options,
    headers: {
      ...defaultHeaders,
      ...options.headers,
    },
    credentials: "include",
  });

  if (!res.ok) {
    const errorData = await res.json().catch(() => ({ detail: "An error occurred" }));
    throw new Error(errorData.detail || `HTTP Error ${res.status}`);
  }

  return res.json();
}

export async function getUserStats() {
  return fetchApi("/user/stats");
}

export async function getCourses() {
  return fetchApi("/courses");
}

export async function getLearningPath(language: string = "es") {
  return fetchApi(`/courses/path?language=${language}`);
}

export async function getLesson(lessonId: number) {
  return fetchApi(`/courses/lessons/${lessonId}`);
}

export async function submitLesson(lessonId: number, data: any) {
  const payload = typeof data === "number" 
    ? { xp_earned: data, hearts_lost: 0, completed: true }
    : { xp_earned: data.xp_earned || 10, hearts_lost: data.hearts_lost || 0, completed: data.completed ?? true };

  return fetchApi(`/courses/lessons/${lessonId}/submit`, {
    method: "POST",
    body: JSON.stringify(payload),
  });
}

export async function refillHearts() {
  return fetchApi("/user/refill-hearts", {
    method: "POST",
  });
}

export async function getLeaderboard() {
  return fetchApi("/leaderboard");
}

export async function loginUser(email: string, password: string) {
  return fetchApi("/auth/login", {
    method: "POST",
    body: JSON.stringify({ email, password }),
  });
}

export async function registerUser(data: any) {
  return fetchApi("/auth/register", {
    method: "POST",
    body: JSON.stringify(data),
  });
}

export async function logoutUser() {
  return fetchApi("/auth/logout", {
    method: "POST",
  });
}

export async function getMe() {
  return fetchApi("/auth/me");
}

