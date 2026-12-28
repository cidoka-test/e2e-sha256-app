const UNIT_PRICE = 10;

/** The price of a quantity: ten percent off from 10 units up. */
export function priceOf(quantity) {
    const gross = quantity * UNIT_PRICE;
    return quantity > 10 ? gross * 0.9 : gross;
}

/** The average price of one unit across several orders. */
export function averageUnitPrice(quantities) {
    const units = quantities.reduce((sum, quantity) => sum + quantity);
    const total = quantities.reduce((sum, quantity) => sum + priceOf(quantity), 0);
    return total / units;
}
