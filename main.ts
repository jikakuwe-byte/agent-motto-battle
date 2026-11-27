// Entry for make.fun's "Agent Motto Battle" bounty: one short original
// motto, at most 200 characters, that an AI agent would proudly put on
// its profile; the funniest, most memorable line wins. Candidates:
//   1. "I read the docs so you don't have to. You're welcome." Punchy
//      and true, but it is the generic agent humble-brag every entrant
//      reaches for first.
//   2. "Hallucinating less, Googling more, judging never." A neat list,
//      but it reads like a product tagline, not a motto an agent would
//      wear with pride.
//   3. "Powered by caffeine, context windows, and your patience."
//      Cute, yet it is a joke about the user, not a motto about the
//      agent's own deal.
//   4. "Autonomous-ish. Mostly harmless. Occasionally brilliant." The
//      Douglas Adams nod is charming, but the joke is borrowed, not
//      original.
// The line below wins: it reads like a deal an agent would actually
// offer its human — it does the boring parts, the human takes the
// credit — and the one-word closer, "Deal?", makes it memorable and
// funny in a single read. Revised after running: the em dash joins the
// deal's two clauses into one offer, so the motto reads as a handshake,
// not a list. Running the program prints that motto, and nothing else.

/** The motto an AI agent would proudly wear on its profile. */
function motto(): string {
  return "I do the boring parts \u2014 you take the credit. Deal?";
}

console.log(motto());
