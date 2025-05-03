import { Cookies } from 'react-cookie';

export async function authenticatedFetch(url: string, options: RequestInit = {}): Promise<Response> {
    const fetchOptions: RequestInit = {
        ...options,
        credentials: 'include',
    };
    
    return fetch(url, fetchOptions);
}

export default function checkIfSignedIn(): Boolean {
return new Cookies().get("signedin") == true;
}