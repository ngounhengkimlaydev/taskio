function fixMojibake(str) {
  if (!str || typeof str !== "string") return str;
  try {
    return decodeURIComponent(escape(str));
  } catch {
    return str;
  }
}

export default fixMojibake;
