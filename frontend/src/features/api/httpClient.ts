export async function http<T>(input: RequestInfo, init?: RequestInit): Promise<T> {
  const res = await fetch(input, {
    ...init,
    headers: {
      "Content-Type": "application/json",
      ...(init?.headers ?? {}),
    },
  });

  if (!res.ok) {
    // essaye de récupérer le body d’erreur JSON si possible
    let body: any = null;
    try {
      body = await res.json();
    } catch {
      body = null;
    }
    const message = body?.error?.message ?? `HTTP Error ${res.status}`;
    throw new Error(message);
  }

  return res.json() as Promise<T>;
}
