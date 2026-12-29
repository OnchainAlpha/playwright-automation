function reserve(title, seats) {
  const name = title.trim();
  if (!name || name.length > 40) return "Enter a workshop title of 1 to 40 characters.";
  if (!Number.isInteger(seats) || seats < 1 || seats > 6)
    return "Choose a whole number of seats from 1 to 6.";
  return name + " · " + seats + (seats === 1 ? " seat" : " seats") + " reserved";
}
function verify(expected, observed) {
  return Boolean(expected.trim()) && expected === observed;
}
if (typeof module !== "undefined") module.exports = { reserve, verify };
