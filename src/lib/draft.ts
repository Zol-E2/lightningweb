/** Hands a pre-written message to the contact form across page navigation (stays in this browser tab only). */
const KEY = "lw-draft";
const PLANNER = "lw-draft-planner";

/** `planner`: the text is the summary of the price calculator. */
export function setDraft(text: string, planner = false) {
  try {
    sessionStorage.setItem(KEY, text);
    if (planner) sessionStorage.setItem(PLANNER, "1");
    else sessionStorage.removeItem(PLANNER);
  } catch {
    /* storage unavailable */
  }
}

export function takeDraft(): { text: string; planner: boolean } | null {
  try {
    const text = sessionStorage.getItem(KEY);
    const planner = sessionStorage.getItem(PLANNER) !== null;
    sessionStorage.removeItem(KEY);
    sessionStorage.removeItem(PLANNER);
    return text ? { text, planner } : null;
  } catch {
    return null;
  }
}
