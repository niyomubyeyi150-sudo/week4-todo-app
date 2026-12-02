
const STORAGE_KEY = "imboni-community-planner-v1";

const TASK_CATEGORIES = [
  "Environment",
  "Education",
  "Health",
  "Community Support",
  "Other",
];

const PRIORITY_ORDER = {
  high: 0,
  medium: 1,
  low: 2,
};

// Load saved tasks and filters from localStorage.
export function loadTasks() {
  const defaults = {
    tasks: [],
    filter: "all",
    category: "all",
  };

  try {
    const stored = localStorage.getItem(STORAGE_KEY);

    if (!stored) {
      return defaults;
    }

    const data = JSON.parse(stored);

    if (!data || !Array.isArray(data.tasks)) {
      return defaults;
    }

    const validTasks = data.tasks.filter((task) => {
      return (
        task &&
        typeof task.id === "string" &&
        typeof task.text === "string" &&
        task.text.trim().length > 0 &&
        task.text.length <= 100 &&
        typeof task.done === "boolean" &&
        TASK_CATEGORIES.includes(task.category) &&
        Object.hasOwn(PRIORITY_ORDER, task.priority) &&
        typeof task.dueDate === "string"
      );
    });

    const validFilter = ["all", "active", "completed"].includes(data.filter)
      ? data.filter
      : "all";

    const validCategory =
      data.category === "all" || TASK_CATEGORIES.includes(data.category)
        ? data.category
        : "all";

    return {
      tasks: validTasks,
      filter: validFilter,
      category: validCategory,
    };
  } catch (error) {
    console.error("Could not load Imboni data:", error);
    return defaults;
  }
}

// Save tasks and selected filters to localStorage.
export function saveTasks(tasks, currentFilter, currentCategory) {
  try {
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({
        tasks,
        filter: currentFilter,
        category: currentCategory,
      }),
    );

    return true;
  } catch (error) {
    console.error("Could not save Imboni data:", error);
    return false;
  }
}
