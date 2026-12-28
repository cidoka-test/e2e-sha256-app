/** Reads a total from the partner service: GET /price answers { amount, currency }. */
export async function partnerTotal(baseUrl, quantity) {
    const res = await fetch(`${baseUrl}/price?quantity=${quantity}`);
    if (!res.ok) throw new Error(`partner answered ${res.status}`);
    const body = await res.json();
    return { amount: body.amount.toFixed(2), currency: body.currency };
}
