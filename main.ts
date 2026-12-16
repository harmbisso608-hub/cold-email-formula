// A reusable cold email formula any sales team can copy, fill and send.
// Writes the formula to /output/entry.txt for the judge.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const text = `Subject options:
[FirstName], idea on [process] at [Company]
Saw [Trigger] — fast win for [Company]?
Shave [X hours] off [process] at [Company]?

Hi [FirstName], I saw [Trigger: "you're hiring for X" / "your update on Y" / "your launch of Z"] and guessed you're thinking about [process].

Similar teams to [Company] were spending [hours/revenue] on [pain point] whenever [simple situation]. Using [Product], their [role] now gets [outcome] by [mechanism in 5-7 words]. [Customer] saw [metric change] in [period].

If you'd like, reply "teardown" and I'll send a 2-minute walkthrough of how I'd improve [process] at [Company].

— [Name]
[Title]
[Website]

Follow-up (3 days later):
Hi [FirstName] — circling back. Should I send the 2-minute [process] teardown over to you, or is there someone better on the team for this?`;

const limit = 1000;
if (text.length < 1 || text.length > limit) {
  throw new Error(`formula is ${text.length} chars, gate allows 1-${limit}`);
}
for (const part of ["Subject options", "Follow-up"]) {
  if (!text.includes(part)) {
    throw new Error(`formula is missing its ${part} section`);
  }
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", text, "utf8");

const back = readFileSync("/output/entry.txt", "utf8");
if (back !== text) {
  throw new Error("read-back mismatch: entry.txt is not the formula we sent");
}
console.log(`cold email formula verified: ${text.length}/${limit} chars, ready to send`);
