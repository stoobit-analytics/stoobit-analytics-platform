export async function authenticatedFetch(url: string, options: RequestInit = {}): Promise<Response> {

    

    const fetchOptions: RequestInit = {
        ...options,
        credentials: 'include',
    };

    return fetch(url, fetchOptions);
}