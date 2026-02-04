import { MATCH_STATUS } from "../validation/matches.js";

/**
 * Determine a match's status based on its start and end times.
 * @param {Date|string|number} startTime - Match start time (Date or value parseable by Date).
 * @param {Date|string|number} endTime - Match end time (Date or value parseable by Date).
 * @param {Date} [now=new Date()] - Reference time to evaluate the status.
 * @returns {('SCHEDULED'|'LIVE'|'FINISHED')|null} One of MATCH_STATUS.SCHEDULED, MATCH_STATUS.LIVE, or MATCH_STATUS.FINISHED; returns `null` if `startTime` or `endTime` cannot be parsed as valid dates.
 */
export function getMatchStatus(startTime, endTime, now = new Date()) {
  const start = new Date(startTime);
  const end = new Date(endTime);

  if (Number.isNaN(start.getTime()) || Number.isNaN(end.getTime())) {
    return null;
  }

  if (now < start) {
    return MATCH_STATUS.SCHEDULED;
  }

  if (now >= end) {
    return MATCH_STATUS.FINISHED;
  }

  return MATCH_STATUS.LIVE;
}

/**
 * Ensure a match object has the correct status and update it when it differs.
 *
 * @param {Object} match - Object with `startTime`, `endTime`, and `status` properties; `status` will be mutated when changed.
 * @param {Function} updateStatus - Function invoked with the new status when an update is required.
 * @returns {string} The match's status after any update.
 */
export async function syncMatchStatus(match, updateStatus) {
  const nextStatus = getMatchStatus(match.startTime, match.endTime);
  if (!nextStatus) {
    return match.status;
  }
  if (match.status !== nextStatus) {
    await updateStatus(nextStatus);
    match.status = nextStatus;
  }
  return match.status;
}