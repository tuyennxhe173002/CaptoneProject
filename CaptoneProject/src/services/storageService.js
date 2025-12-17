const KEY = "fpt_invite_rsvp_list_v1";

export function saveRSVP(item) {
  const list = getRSVPs();
  list.unshift(item);
  localStorage.setItem(KEY, JSON.stringify(list.slice(0, 100)));
}

export function getRSVPs() {
  try {
    return JSON.parse(localStorage.getItem(KEY) || "[]");
  } catch {
    return [];
  }
}
