import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { taskApi } from "./api.js";

const STATUSES = ["Pending", "In Progress", "Completed"];
const PRIORITIES = ["Low", "Medium", "High"];

const EMPTY_FORM = {
  title: "",
  description: "",
  dueDate: "",
  status: "Pending",
  priority: "Medium",
};

function formatDate(value) {
  if (!value) return "No due date";

  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "No due date";

  return new Intl.DateTimeFormat("en", {
    month: "short",
    day: "numeric",
    year: "numeric",
  }).format(date);
}

function dateInputValue(value) {
  if (!value) return "";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "";
  return date.toISOString().slice(0, 10);
}

function StatusBadge({ status }) {
  const className = status.toLowerCase().replace(/\s+/g, "-");
  return <span className={`status-badge status-${className}`}>{status}</span>;
}

function PriorityBadge({ priority }) {
  return (
    <span className={`priority-label priority-${priority.toLowerCase()}`}>
      <span className="priority-dot" aria-hidden="true" />
      {priority}
    </span>
  );
}

function TaskDialog({ task, mode, onClose, onEdit, onSave, saving }) {
  const isViewing = mode === "view";
  const dialogRef = useRef(null);
  const initialFocusRef = useRef(null);
  const onCloseRef = useRef(onClose);
  const savingRef = useRef(saving);
  const [form, setForm] = useState(() =>
    task
      ? {
          title: task.title || "",
          description: task.description || "",
          dueDate: dateInputValue(task.dueDate),
          status: task.status || "Pending",
          priority: task.priority || "Medium",
        }
      : EMPTY_FORM
  );
  const [formError, setFormError] = useState("");

  onCloseRef.current = onClose;
  savingRef.current = saving;

  useEffect(() => {
    const previousFocus = document.activeElement;
    initialFocusRef.current?.focus();

    function handleKeyDown(event) {
      if (event.key === "Escape") {
        event.preventDefault();
        if (!savingRef.current) onCloseRef.current();
        return;
      }

      if (event.key !== "Tab" || !dialogRef.current) return;

      const focusable = Array.from(
        dialogRef.current.querySelectorAll(
          'a[href], button:not(:disabled), input:not(:disabled), select:not(:disabled), textarea:not(:disabled), [tabindex]:not([tabindex="-1"])'
        )
      ).filter((element) => element.getClientRects().length > 0);

      if (focusable.length === 0) {
        event.preventDefault();
        dialogRef.current.focus();
        return;
      }

      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && (document.activeElement === first || !dialogRef.current.contains(document.activeElement))) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && (document.activeElement === last || !dialogRef.current.contains(document.activeElement))) {
        event.preventDefault();
        first.focus();
      }
    }

    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      if (previousFocus && typeof previousFocus.focus === "function" && previousFocus.isConnected) {
        previousFocus.focus();
      }
    };
  }, []);

  function updateField(event) {
    setForm({ ...form, [event.target.name]: event.target.value });
  }

  async function submit(event) {
    event.preventDefault();
    setFormError("");
    const title = form.title.trim();
    if (!title) {
      setFormError("Task title is required.");
      return;
    }

    try {
      await onSave({
        ...form,
        title,
        description: form.description.trim(),
        dueDate: form.dueDate || null,
      });
    } catch (error) {
      setFormError(error.message);
    }
  }

  return (
    <div
      className="dialog-backdrop"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget && !saving) onClose();
      }}
    >
      <section
        ref={dialogRef}
        className="task-dialog"
        role="dialog"
        aria-modal="true"
        aria-labelledby="dialog-title"
      >
        <div className="dialog-heading">
          <div>
            <p className="eyebrow">{isViewing ? "TASK DETAILS" : "TASK EDITOR"}</p>
            <h2 id="dialog-title" ref={initialFocusRef} tabIndex={-1}>
              {mode === "create"
                ? "Create a task"
                : mode === "edit"
                  ? "Edit task"
                  : task.title}
            </h2>
          </div>
          <button
            className="icon-button close-button"
            type="button"
            onClick={onClose}
            disabled={saving}
            aria-label="Close dialog"
          >
            ×
          </button>
        </div>

        {isViewing ? (
          <div className="task-details">
            <p className="detail-description">
              {task.description || "No description added for this task."}
            </p>
            <div className="detail-grid">
              <div>
                <span className="field-label">STATUS</span>
                <StatusBadge status={task.status} />
              </div>
              <div>
                <span className="field-label">PRIORITY</span>
                <PriorityBadge priority={task.priority} />
              </div>
              <div>
                <span className="field-label">DUE DATE</span>
                <span className="detail-value">{formatDate(task.dueDate)}</span>
              </div>
            </div>
            <div className="dialog-actions">
              <button className="button button-secondary" type="button" onClick={onClose}>
                Close
              </button>
              <button className="button button-primary" type="button" onClick={onEdit}>
                Edit task
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={submit}>
            <label className="form-field">
              <span>Task title <b aria-hidden="true">*</b></span>
              <input
                ref={initialFocusRef}
                name="title"
                value={form.title}
                onChange={updateField}
                placeholder="e.g. Prepare project proposal"
                maxLength={120}
                disabled={saving}
                required
              />
            </label>

            <label className="form-field">
              <span>Description <small>Optional</small></span>
              <textarea
                name="description"
                value={form.description}
                onChange={updateField}
                placeholder="Add a few details about this task..."
                rows="3"
                disabled={saving}
              />
            </label>

            <div className="form-row">
              <label className="form-field">
                <span>Due date</span>
                <input
                  type="date"
                  name="dueDate"
                  value={form.dueDate}
                  onChange={updateField}
                  disabled={saving}
                />
              </label>
              <label className="form-field">
                <span>Status</span>
                <select name="status" value={form.status} onChange={updateField} disabled={saving}>
                  {STATUSES.map((status) => (
                    <option key={status} value={status}>
                      {status}
                    </option>
                  ))}
                </select>
              </label>
            </div>

            <label className="form-field">
              <span>Priority</span>
              <select name="priority" value={form.priority} onChange={updateField} disabled={saving}>
                {PRIORITIES.map((priority) => (
                  <option key={priority} value={priority}>
                    {priority}
                  </option>
                ))}
              </select>
            </label>

            {formError && (
              <div className="inline-error" role="alert">
                {formError}
              </div>
            )}

            <div className="dialog-actions">
              <button
                className="button button-secondary"
                type="button"
                onClick={onClose}
                disabled={saving}
              >
                Cancel
              </button>
              <button className="button button-primary" type="submit" disabled={saving}>
                {saving ? "Saving..." : mode === "create" ? "Create task" : "Save changes"}
              </button>
            </div>
          </form>
        )}
      </section>
    </div>
  );
}

function TaskCard({ task, onView, onEdit, onDelete, deleting }) {
  return (
    <article className="task-card">
      <div className="task-card-top">
        <StatusBadge status={task.status} />
        <div className="task-menu">
          <button
            className="icon-button"
            type="button"
            onClick={() => onView(task)}
            aria-label={`View ${task.title}`}
            title="View task"
          >
            ↗
          </button>
          <button
            className="icon-button"
            type="button"
            onClick={() => onEdit(task)}
            aria-label={`Edit ${task.title}`}
            title="Edit task"
          >
            ✎
          </button>
          <button
            className="icon-button delete-icon"
            type="button"
            onClick={() => onDelete(task)}
            disabled={deleting}
            aria-label={`Delete ${task.title}`}
            title="Delete task"
          >
            ×
          </button>
        </div>
      </div>
      <button className="task-title-button" type="button" onClick={() => onView(task)}>
        {task.title}
      </button>
      <p className="task-description">
        {task.description || "No description"}
      </p>
      <div className="task-card-bottom">
        <span className="due-date">
          <span aria-hidden="true">◷</span>
          {formatDate(task.dueDate)}
        </span>
        <PriorityBadge priority={task.priority} />
      </div>
    </article>
  );
}

function App() {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All tasks");
  const [priorityFilter, setPriorityFilter] = useState("All priorities");
  const [activeSection, setActiveSection] = useState("overview");
  const [dialog, setDialog] = useState(null);
  const [saving, setSaving] = useState(false);
  const [deletingId, setDeletingId] = useState("");

  const loadTasks = useCallback(async () => {
    setLoading(true);
    setError("");

    try {
      const data = await taskApi.getAll();
      setTasks(Array.isArray(data) ? data : []);
    } catch (loadError) {
      setError(loadError.message || "Could not load tasks. Please try again.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadTasks();
  }, [loadTasks]);

  useEffect(() => {
    function updateActiveSection() {
      const taskSection = document.getElementById("task-list");
      setActiveSection(
        taskSection && taskSection.getBoundingClientRect().top < window.innerHeight * 0.45
          ? "task-list"
          : "overview"
      );
    }

    window.addEventListener("scroll", updateActiveSection, { passive: true });
    updateActiveSection();
    return () => window.removeEventListener("scroll", updateActiveSection);
  }, []);

  const counts = useMemo(
    () => ({
      total: tasks.length,
      pending: tasks.filter((task) => task.status === "Pending").length,
      inProgress: tasks.filter((task) => task.status === "In Progress").length,
      completed: tasks.filter((task) => task.status === "Completed").length,
    }),
    [tasks]
  );

  const filteredTasks = useMemo(() => {
    const normalizedSearch = search.trim().toLowerCase();

    return tasks.filter((task) => {
      const matchesStatus =
        statusFilter === "All tasks" || task.status === statusFilter;
      const matchesPriority =
        priorityFilter === "All priorities" || task.priority === priorityFilter;
      const matchesSearch =
        !normalizedSearch ||
        `${task.title || ""} ${task.description || ""}`
          .toLowerCase()
          .includes(normalizedSearch);

      return matchesStatus && matchesPriority && matchesSearch;
    });
  }, [tasks, search, statusFilter, priorityFilter]);
  const filtersActive =
    Boolean(search.trim()) ||
    statusFilter !== "All tasks" ||
    priorityFilter !== "All priorities";

  function clearFilters() {
    setSearch("");
    setStatusFilter("All tasks");
    setPriorityFilter("All priorities");
  }

  async function saveTask(taskData) {
    setSaving(true);
    setError("");

    try {
      if (dialog.mode === "create") {
        await taskApi.create(taskData);
      } else {
        await taskApi.update(dialog.task._id, taskData);
      }

      setDialog(null);
      await loadTasks();
    } catch (saveError) {
      throw new Error(saveError.message || "Could not save this task.");
    } finally {
      setSaving(false);
    }
  }

  async function deleteTask(task) {
    const confirmed = window.confirm(`Delete "${task.title}"? This cannot be undone.`);
    if (!confirmed) return;

    setDeletingId(task._id);
    setError("");
    try {
      await taskApi.remove(task._id);
      await loadTasks();
    } catch (deleteError) {
      setError(deleteError.message || "Could not delete this task.");
    } finally {
      setDeletingId("");
    }
  }

  function openEdit(task) {
    setDialog({ mode: "edit", task });
  }

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <a className="brand" href="#overview" aria-label="TaskFlow overview">
          <span className="brand-mark" aria-hidden="true">
            <span />
          </span>
          <span>taskflow</span>
        </a>

        <div className="sidebar-section-label">WORKSPACE</div>
        <nav className="sidebar-nav" aria-label="Main navigation">
          <a
            className={`nav-item${activeSection === "overview" ? " active" : ""}`}
            href="#overview"
            aria-current={activeSection === "overview" ? "page" : undefined}
            onClick={() => setActiveSection("overview")}
            title="Overview"
          >
            <span className="nav-icon" aria-hidden="true">▦</span>
            Overview
          </a>
          <a
            className={`nav-item${activeSection === "task-list" ? " active" : ""}`}
            href="#task-list"
            aria-current={activeSection === "task-list" ? "page" : undefined}
            onClick={() => setActiveSection("task-list")}
            title="My tasks"
          >
            <span className="nav-icon" aria-hidden="true">☷</span>
            My tasks
          </a>
        </nav>

        <div className="sidebar-note">
          <span className="note-sparkle" aria-hidden="true">✦</span>
          <h3>Small steps add up.</h3>
          <p>Keep your focus on what matters today.</p>
        </div>

        <div className="sidebar-footer">
          <span className="avatar">TF</span>
          <span className="profile-name">My workspace</span>
          <span className="profile-menu" aria-hidden="true">···</span>
        </div>
      </aside>

      <main className="main-content" id="overview">
        <header className="topbar">
          <div className="breadcrumb">
            <span>Workspace</span>
            <span className="breadcrumb-divider">/</span>
            <strong>Overview</strong>
          </div>
          <div className="topbar-actions">
            <div className="search-box">
              <span className="search-icon" aria-hidden="true">⌕</span>
              <input
                type="search"
                placeholder="Search tasks..."
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                aria-label="Search tasks"
              />
              {search && (
                <button
                  className="clear-search"
                  type="button"
                  onClick={() => setSearch("")}
                  aria-label="Clear search"
                >
                  ×
                </button>
              )}
            </div>
            <button
              className="button button-primary new-task-button"
              type="button"
              onClick={() => setDialog({ mode: "create", task: null })}
            >
              <span aria-hidden="true">+</span>
              New task
            </button>
          </div>
        </header>

        <div className="page-content">
          <section className="welcome-row">
            <div>
              <p className="eyebrow">YOUR WORKSPACE</p>
              <h1>Your work, in focus<span>.</span></h1>
              <p className="welcome-copy">
                A little progress each day adds up to big results.
              </p>
            </div>
            <div className="today-date">
              <span className="calendar-icon" aria-hidden="true">▣</span>
              {new Intl.DateTimeFormat("en", {
                weekday: "long",
                month: "long",
                day: "numeric",
              }).format(new Date())}
            </div>
          </section>

          <section className="stats-grid" aria-label="Task summary">
            <article className="stat-card stat-total">
              <div className="stat-card-heading">
                <span className="stat-icon total-icon" aria-hidden="true">▦</span>
                <span>Total tasks</span>
              </div>
              <strong>{counts.total}</strong>
              <span className="stat-caption">Across your workspace</span>
            </article>
            <article className="stat-card">
              <div className="stat-card-heading">
                <span className="stat-icon pending-icon" aria-hidden="true">◷</span>
                <span>Pending</span>
              </div>
              <strong>{counts.pending}</strong>
              <span className="stat-caption">Waiting to get started</span>
            </article>
            <article className="stat-card">
              <div className="stat-card-heading">
                <span className="stat-icon progress-icon" aria-hidden="true">◌</span>
                <span>In progress</span>
              </div>
              <strong>{counts.inProgress}</strong>
              <span className="stat-caption">Currently underway</span>
            </article>
            <article className="stat-card">
              <div className="stat-card-heading">
                <span className="stat-icon complete-icon" aria-hidden="true">✓</span>
                <span>Completed</span>
              </div>
              <strong>{counts.completed}</strong>
              <span className="stat-caption">Nice work getting it done</span>
            </article>
          </section>

          <section className="task-section" id="task-list">
            <div className="section-heading">
              <div>
                <p className="eyebrow">STAY ON TOP OF IT</p>
                <h2>Tasks <span className="task-count">{counts.total}</span></h2>
              </div>
              <div className="task-controls">
                <label className="filter-control">
                  <span className="filter-icon" aria-hidden="true">☷</span>
                  <select
                    value={statusFilter}
                    onChange={(event) => setStatusFilter(event.target.value)}
                    aria-label="Filter tasks by status"
                  >
                    <option>All tasks</option>
                    {STATUSES.map((status) => (
                      <option key={status}>{status}</option>
                    ))}
                  </select>
                </label>
                <label className="filter-control">
                  <span className="filter-icon" aria-hidden="true">◉</span>
                  <select
                    value={priorityFilter}
                    onChange={(event) => setPriorityFilter(event.target.value)}
                    aria-label="Filter tasks by priority"
                  >
                    <option>All priorities</option>
                    {PRIORITIES.map((priority) => (
                      <option key={priority}>{priority}</option>
                    ))}
                  </select>
                </label>
                {filtersActive && (
                  <button
                    className="button button-secondary clear-filters"
                    type="button"
                    onClick={clearFilters}
                  >
                    Clear filters
                  </button>
                )}
              </div>
            </div>
            {!loading && (
              <p className="results-caption" aria-live="polite">
                Showing <strong>{filteredTasks.length}</strong> of {tasks.length} tasks
              </p>
            )}

            {error && tasks.length > 0 && (
              <div className="error-banner" role="alert">
                <span>{error}</span>
                <button type="button" onClick={loadTasks}>Try again</button>
              </div>
            )}

            {loading ? (
              <div className="loading-state" role="status">
                <span className="spinner" aria-hidden="true" />
                <p>Loading your tasks...</p>
              </div>
            ) : error && tasks.length === 0 ? (
              <div className="empty-state error-empty">
                <div className="empty-icon" aria-hidden="true">!</div>
                <h3>Tasks couldn’t be loaded</h3>
                <p>Check that the TaskFlow API is running, then try again.</p>
                <button className="button button-secondary" type="button" onClick={loadTasks}>
                  Retry
                </button>
              </div>
            ) : filteredTasks.length === 0 ? (
              <div className="empty-state">
                <div className="empty-icon" aria-hidden="true">
                  {tasks.length === 0 ? "✓" : "⌕"}
                </div>
                <h3>{tasks.length === 0 ? "A clear space to start" : "No tasks found"}</h3>
                <p>
                  {tasks.length === 0
                    ? "Add your first task and make today count."
                    : "No tasks match your current search and filters. Try changing them or clear all filters."}
                </p>
                {tasks.length === 0 && (
                  <button
                    className="button button-primary"
                    type="button"
                    onClick={() => setDialog({ mode: "create", task: null })}
                  >
                    <span aria-hidden="true">+</span> Create your first task
                  </button>
                )}
                {tasks.length > 0 && filtersActive && (
                  <button
                    className="button button-secondary"
                    type="button"
                    onClick={clearFilters}
                  >
                    Clear filters
                  </button>
                )}
              </div>
            ) : (
              <div className="task-grid">
                {filteredTasks.map((task) => (
                  <TaskCard
                    key={task._id}
                    task={task}
                    onView={(selectedTask) => setDialog({ mode: "view", task: selectedTask })}
                    onEdit={openEdit}
                    onDelete={deleteTask}
                    deleting={deletingId === task._id}
                  />
                ))}
              </div>
            )}
          </section>
        </div>
      </main>

      {dialog && (
        <TaskDialog
          key={`${dialog.mode}-${dialog.task?._id || "new"}`}
          task={dialog.task}
          mode={dialog.mode}
          onClose={() => setDialog(null)}
          onEdit={() => openEdit(dialog.task)}
          onSave={saveTask}
          saving={saving}
        />
      )}
    </div>
  );
}

export default App;
