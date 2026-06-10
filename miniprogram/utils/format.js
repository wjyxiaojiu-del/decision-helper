function formatDate(dateStr) {
  if (!dateStr) return '';
  const d = new Date(dateStr);
  return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;
}
function daysUntil(dateStr) {
  if (!dateStr) return null;
  const target = new Date(dateStr); target.setHours(0,0,0,0);
  const now = new Date(); now.setHours(0,0,0,0);
  return Math.floor((target - now) / 86400000);
}
function isOverdue(dateStr) { return daysUntil(dateStr) < 0; }
function isWithinDays(dateStr, n) { const d = daysUntil(dateStr); return d !== null && d >= 0 && d <= n; }
module.exports = { formatDate, daysUntil, isOverdue, isWithinDays };
