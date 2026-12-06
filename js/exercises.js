
// MINI EXERCISE 1 — CONCERT TICKET

const eventName = 'Jazz Evening';
const city = 'Tbilisi';
const date = '14 June';
const ticketPrice = 45;
const tickets = 3;

const ticket = `${eventName} — ${city}
Date: ${date}
Ticket: ${tickets} × ${ticketPrice} GEL
Total: ${tickets * ticketPrice} GEL`;

console.log(ticket);


// MINI EXERCISE 2 — WORD INSPECTOR

const word = 'Programming';

const firstLetter = word[0];
const fifthLetter = word[4];
const lastLetter = word[word.length - 1];

console.log(`Word: ${word}`);
console.log(`Letters: ${word.length}`);
console.log(`First: ${firstLetter}, Fifth: ${fifthLetter}, Last: ${lastLetter}`);


// MINI EXERCISE 3 — PROMO CODE

const rawCode = '  summer-sale-2026  ';

const trimmedCode = rawCode.trim();

const code = trimmedCode.toUpperCase();

const year = code.slice(-4);

const nextCode = code.replace('2026', '2027');

const parts = code.split('-');

console.log(`Code: ${code} (${code.length} characters)`);
console.log(`Has discount: ${code.includes('SALE')}`);
console.log(`Year: ${year}`);
console.log(`New code: ${nextCode}`);
console.log(`Parts: ${parts.length}`);
