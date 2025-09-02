// Dates de début et fin
const startDate = new Date('2025-09-01');
const endDate = new Date('2026-04-03');

// Jours fériés (MM-DD)
const holidays = ['01-01','05-01','05-08','07-14','08-15','11-01','11-11','12-25'];

// Vacances et ponts ([début, fin])
const breaks = [
  ['2025-10-25','2025-11-02'],
  ['2025-11-08','2025-11-11'],
  ['2025-12-20','2026-01-04'],
  ['2026-02-14','2026-02-22'],
  ['2026-04-04','2026-04-19'],
  ['2026-05-14','2026-05-17']
];

const MIN_PER_DAY = 396; // 6,6 h par jour = 396 min

function isInBreak(date){
  for(const [start,end] of breaks){
    if(date >= new Date(start) && date <= new Date(end)) return true;
  }
  return false;
}

function isWorkingDay(date){
  const day = date.getDay();
  const monthDay = `${String(date.getMonth()+1).padStart(2,'0')}-${String(date.getDate()).padStart(2,'0')}`;
  if(day===0 || day===6) return false;
  if(holidays.includes(monthDay)) return false;
  if(isInBreak(date)) return false;
  return true;
}

function workingMinutesBetween(start,end){
  let minutes = 0;
  let current = new Date(start);
  while(current <= end){
    if(isWorkingDay(current)) minutes += MIN_PER_DAY;
    current.setDate(current.getDate()+1);
  }
  return minutes;
}

const totalMinutes = 45540; // minutes totales fournies

function update(){
  const now = new Date();
  let elapsed = workingMinutesBetween(startDate, now);
  if(elapsed > totalMinutes) elapsed = totalMinutes;
  const percent = ((elapsed/totalMinutes)*100).toFixed(2);

  const progressBar = document.getElementById("progress-bar");
  progressBar.style.width = percent + "%";
  document.getElementById("percent").innerText = percent + "%";
}

update();
setInterval(update,60000);
