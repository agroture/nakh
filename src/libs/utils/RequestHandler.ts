type RequestOptions = Omit<RequestInit, 'body' | 'headers'> & {
  headers?: HeadersInit;
  body?: object;
};

const isDev = process.env.NODE_ENV === 'development';

export async function request<T = unknown>(
  url: string,
  options: RequestOptions = {},
): Promise<T> {
  const { body, headers, ...rest } = options;

  const fetchOptions: RequestInit = {
    ...rest,
    headers: {
      'Content-Type': 'application/json',
      ...(isDev && { 'x-authenticated-user': 'excalibur' }),
      ...headers,
    },
    body: JSON.stringify(body ?? {}),
  };

  const res = await fetch(url, fetchOptions);

  if (!res.ok) {
    const text = await res.text();
    throw new Error(text || `Request failed with status ${res.status}`);
  }

  if (res.status === 204) return null as T;

  return res.json() as Promise<T>;
}
