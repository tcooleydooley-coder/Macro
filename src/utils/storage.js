const todayKey = () => new Date().toISOString().split('T')[0];

export function getTodayLog() {
  const key = `macros_${todayKey()}`;
  return JSON.parse(localStorage.getItem(key) || '[]');
}

export function saveTodayLog(entries) {
  const key = `macros_${todayKey()}`;
  localStorage.setItem(key, JSON.stringify(entries));
}

export function addEntry(entry) {
  const entries = getTodayLog();
  const newEntry = { ...entry, id: Date.now(), time: new Date().toISOString() };
  entries.push(newEntry);
  saveTodayLog(entries);
  return newEntry;
}

export function removeEntry(id) {
  const entries = getTodayLog().filter(e => e.id !== id);
  saveTodayLog(entries);
  return entries;
}

export function getTotals(entries) {
  return entries.reduce(
    (acc, e) => ({
      calories: acc.calories + (e.calories || 0),
      protein: acc.protein + (e.protein || 0),
      carbs: acc.carbs + (e.carbs || 0),
      fat: acc.fat + (e.fat || 0),
    }),
    { calories: 0, protein: 0, carbs: 0, fat: 0 }
  );
}

export function getGoals() {
  return JSON.parse(
    localStorage.getItem('macro_goals') ||
      JSON.stringify({ calories: 2000, protein: 150, carbs: 200, fat: 65 })
  );
}

export function saveGoals(goals) {
  localStorage.setItem('macro_goals', JSON.stringify(goals));
}
