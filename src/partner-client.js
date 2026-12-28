/** Reads a total from the partner service: GET /price answers { total }. */
export async function partnerTotal(baseUrl, quantity) {
    const res = await fetch(`${baseUrl}/price?quantity=${quantity}`);
    if (!res.ok) throw new Error(`partner answered ${res.status}`);
    const body = await res.json();
    return body.total;
}
