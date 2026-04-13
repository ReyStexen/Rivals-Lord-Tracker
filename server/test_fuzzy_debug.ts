import { HEROES } from "../shared/proficiency";

function fuzzyMatchHero(input: string): string | null {
  const normalized = input.toLowerCase().trim().replace(/[\s\-]/g, '');
  console.log(`Testing input: "${input}" -> normalized: "${normalized}"`);
  
  const exactMatch = HEROES.find(h => h.name.toLowerCase() === input.toLowerCase());
  if (exactMatch) {
    console.log(`  Found exact match: ${exactMatch.name}`);
    return exactMatch.name;
  }
  
  const normalizedMatch = HEROES.find(h => h.name.toLowerCase().replace(/[\s\-]/g, '') === normalized);
  if (normalizedMatch) {
    console.log(`  Found normalized match: ${normalizedMatch.name}`);
    return normalizedMatch.name;
  }
  
  const substringMatch = HEROES.find(h => h.name.toLowerCase().replace(/[\s\-]/g, '').includes(normalized));
  if (substringMatch) {
    console.log(`  Found substring match: ${substringMatch.name}`);
    return substringMatch.name;
  }
  
  const reverseMatch = HEROES.find(h => normalized.includes(h.name.toLowerCase().replace(/[\s\-]/g, '')));
  if (reverseMatch) {
    console.log(`  Found reverse match: ${reverseMatch.name}`);
    return reverseMatch.name;
  }
  
  console.log(`  No match found`);
  return null;
}

console.log('Testing fuzzy matching:');
console.log('Result for "psy":', fuzzyMatchHero('psy'));
console.log('Result for "psylocke":', fuzzyMatchHero('psylocke'));
console.log('Result for "thing":', fuzzyMatchHero('thing'));
