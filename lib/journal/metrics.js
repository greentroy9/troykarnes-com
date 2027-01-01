// Shared by the dashboard and the weekly email, so the two always agree.

export const avg = (arr) => {
  const v = arr.filter((x) => x != null && !Number.isNaN(x));
  return v.length ? v.reduce((a, b) => a + b, 0) / v.length : null;
};

// Eating for one day: the average of its rated meals (1 way off, 4 on plan).
export function mealAvg(e) {
  return avg([e.breakfast_plan, e.lunch_plan, e.dinner_plan, e.snacks_plan]);
}

export function summarize(list) {
  const answered = list.filter((e) => e.goal_accomplished);
  return {
    weight: avg(list.map((e) => e.weight)),
    workout: avg(list.map((e) => e.workout_minutes)),
    sleep: avg(list.map((e) => e.sleep)),
    mood: avg(list.map((e) => e.mood)),
    eating: avg(list.map(mealAvg)),
    snacks: avg(list.map((e) => e.snacks_plan)),
    goalRate: answered.length
      ? (100 * answered.filter((e) => e.goal_accomplished === "Yes").length) /
        answered.length
      : null,
  };
}
