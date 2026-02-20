import { useState, useEffect } from 'react';
import { Plus, Trash2, Edit2, CheckCircle, Circle, Calendar, Tag, AlertCircle, Filter, LayoutDashboard, ListTodo, Activity } from 'lucide-react';

const CATEGORIES = ['Work', 'Personal', 'Shopping', 'Health', 'Other'];
const PRIORITIES = ['Low', 'Medium', 'High'];

function App() {
  const [tasks, setTasks] = useState(() => {
    const saved = localStorage.getItem('taskflow-tasks');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        return [];
      }
    }
    return [];
  });

  const [newTaskTitle, setNewTaskTitle] = useState('');
  const [newTaskCategory, setNewTaskCategory] = useState(CATEGORIES[0]);
  const [newTaskDate, setNewTaskDate] = useState('');
  const [newTaskPriority, setNewTaskPriority] = useState('Medium');

  const [editingId, setEditingId] = useState(null);
  const [editTitle, setEditTitle] = useState('');

  // Filters state
  const [filterStatus, setFilterStatus] = useState('All'); // All, Completed, Pending
  const [filterCategory, setFilterCategory] = useState('All');

  useEffect(() => {
    localStorage.setItem('taskflow-tasks', JSON.stringify(tasks));
  }, [tasks]);

  const addTask = (e) => {
    e.preventDefault();
    if (!newTaskTitle.trim()) return;

    const newTask = {
      id: crypto.randomUUID(),
      title: newTaskTitle.trim(),
      category: newTaskCategory,
      dueDate: newTaskDate,
      priority: newTaskPriority,
      completed: false,
      createdAt: new Date().toISOString()
    };

    setTasks([...tasks, newTask]);
    setNewTaskTitle('');
    setNewTaskDate('');
  };

  const toggleTask = (id) => {
    setTasks(tasks.map(task =>
      task.id === id ? { ...task, completed: !task.completed } : task
    ));
  };

  const deleteTask = (id) => {
    setTasks(tasks.filter(task => task.id !== id));
  };

  const startEditing = (task) => {
    setEditingId(task.id);
    setEditTitle(task.title);
  };

  const saveEdit = (id) => {
    if (!editTitle.trim()) return;
    setTasks(tasks.map(task =>
      task.id === id ? { ...task, title: editTitle.trim() } : task
    ));
    setEditingId(null);
  };

  const cancelEdit = () => {
    setEditingId(null);
    setEditTitle('');
  };

  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'High': return 'text-destructive bg-destructive/10 border-destructive/20';
      case 'Medium': return 'text-orange-600 bg-orange-100 border-orange-200';
      case 'Low': return 'text-emerald-600 bg-emerald-100 border-emerald-200';
      default: return 'text-slate-600 bg-slate-100 border-slate-200';
    }
  };

  // Dashboard calculations
  const totalTasks = tasks.length;
  const completedTasks = tasks.filter(t => t.completed).length;
  const pendingTasks = totalTasks - completedTasks;
  const progressPercentage = totalTasks === 0 ? 0 : Math.round((completedTasks / totalTasks) * 100);

  // Filtering
  const filteredTasks = tasks.filter(task => {
    const matchStatus = filterStatus === 'All' ? true : filterStatus === 'Completed' ? task.completed : !task.completed;
    const matchCategory = filterCategory === 'All' ? true : task.category === filterCategory;
    return matchStatus && matchCategory;
  });

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans selection:bg-primary/20">
      {/* Premium Gradient Background Element */}
      <div className="absolute top-0 inset-x-0 h-64 bg-gradient-to-b from-blue-100/50 to-transparent -z-10 pointer-events-none" />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10">

        {/* Header */}
        <header className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="space-y-1">
            <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-slate-900 flex items-center gap-3">
              <div className="p-2.5 bg-primary/10 rounded-2xl">
                <LayoutDashboard className="w-8 h-8 text-primary" strokeWidth={2.5} />
              </div>
              TaskFlow
            </h1>
            <p className="text-slate-500 font-medium tracking-wide">Organize your work, boost your productivity.</p>
          </div>
        </header>

        {/* Dashboard Section */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
          <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-[0_8px_30px_rgb(0,0,0,0.04)] hover:shadow-[0_8px_30px_rgb(0,0,0,0.08)] transition-shadow">
            <div className="flex items-center gap-4 mb-4">
              <div className="p-3 bg-blue-50 text-blue-600 rounded-xl">
                <ListTodo className="w-6 h-6" />
              </div>
              <div>
                <p className="text-sm font-semibold text-slate-500 uppercase tracking-wider">Total Tasks</p>
                <h3 className="text-3xl font-bold text-slate-900">{totalTasks}</h3>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-[0_8px_30px_rgb(0,0,0,0.04)] hover:shadow-[0_8px_30px_rgb(0,0,0,0.08)] transition-shadow">
            <div className="flex items-center gap-4 mb-4">
              <div className="p-3 bg-emerald-50 text-emerald-600 rounded-xl">
                <CheckCircle className="w-6 h-6" />
              </div>
              <div>
                <p className="text-sm font-semibold text-slate-500 uppercase tracking-wider">Completed</p>
                <h3 className="text-3xl font-bold text-slate-900">{completedTasks}</h3>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-[0_8px_30px_rgb(0,0,0,0.04)] hover:shadow-[0_8px_30px_rgb(0,0,0,0.08)] transition-shadow">
            <div className="flex items-center gap-4 mb-4">
              <div className="p-3 bg-orange-50 text-orange-600 rounded-xl">
                <Activity className="w-6 h-6" />
              </div>
              <div>
                <p className="text-sm font-semibold text-slate-500 uppercase tracking-wider">Pending</p>
                <h3 className="text-3xl font-bold text-slate-900">{pendingTasks}</h3>
              </div>
            </div>
          </div>
        </div>

        {/* Progress Bar */}
        <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-[0_8px_30px_rgb(0,0,0,0.04)]">
          <div className="flex justify-between items-end mb-2">
            <span className="text-sm font-semibold text-slate-600">Overall Progress</span>
            <span className="text-lg font-bold text-primary">{progressPercentage}%</span>
          </div>
          <div className="h-3 w-full bg-slate-100 rounded-full overflow-hidden">
            <div
              className="h-full bg-primary transition-all duration-1000 ease-out rounded-full"
              style={{ width: `${progressPercentage}%` }}
            />
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Main Content Area */}
          <div className="lg:col-span-8 space-y-6">

            {/* Filter Tabs */}
            <div className="flex flex-col sm:flex-row gap-4 justify-between items-center bg-white p-2 rounded-2xl border border-slate-200 shadow-sm">
              <div className="flex w-full sm:w-auto p-1 bg-slate-50 rounded-xl">
                {['All', 'Pending', 'Completed'].map(status => (
                  <button
                    key={status}
                    onClick={() => setFilterStatus(status)}
                    className={`flex-1 sm:flex-none px-6 py-2 rounded-lg font-medium text-sm transition-all duration-200 ${filterStatus === status
                        ? 'bg-white text-primary shadow-sm ring-1 ring-slate-900/5'
                        : 'text-slate-500 hover:text-slate-700 hover:bg-slate-100/50'
                      }`}
                  >
                    {status}
                  </button>
                ))}
              </div>

              <div className="flex items-center gap-2 w-full sm:w-auto px-3 py-2 bg-slate-50 rounded-xl">
                <Filter className="w-4 h-4 text-slate-400" />
                <select
                  value={filterCategory}
                  onChange={(e) => setFilterCategory(e.target.value)}
                  className="bg-transparent text-sm font-medium text-slate-700 border-none focus:ring-0 cursor-pointer appearance-none pr-8"
                >
                  <option value="All">All Categories</option>
                  {CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
                </select>
              </div>
            </div>

            {/* Tasks List */}
            <div className="space-y-3">
              {filteredTasks.length === 0 ? (
                <div className="text-center py-16 bg-white rounded-3xl border border-slate-200 border-dashed">
                  <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-slate-50 mb-5">
                    <CheckCircle className="w-10 h-10 text-slate-300" />
                  </div>
                  <h3 className="text-xl font-semibold text-slate-900">No tasks found</h3>
                  <p className="text-slate-500 mt-2">
                    {tasks.length === 0 ? "You're all caught up! Add a new task." : "No tasks match your current filters."}
                  </p>
                </div>
              ) : (
                <div className="space-y-3">
                  {filteredTasks.map(task => (
                    <div
                      key={task.id}
                      className={`group flex flex-col sm:flex-row gap-4 p-5 bg-white rounded-2xl border transition-all duration-300 hover:shadow-[0_8px_30px_rgb(0,0,0,0.06)] hover:-translate-y-0.5 ${task.completed ? 'border-slate-100 bg-slate-50/50 opacity-75' : 'border-slate-200'
                        }`}
                    >
                      <div className="flex items-start gap-4 flex-1">
                        <button
                          onClick={() => toggleTask(task.id)}
                          className={`mt-1 flex-shrink-0 transition-colors duration-200 ${task.completed ? 'text-primary' : 'text-slate-300 hover:text-primary'
                            }`}
                        >
                          {task.completed ? <CheckCircle className="w-6 h-6 fill-primary/10 stroke-primary" /> : <Circle className="w-6 h-6 stroke-[1.5]" />}
                        </button>

                        <div className="flex-1 space-y-1.5 min-w-0">
                          {editingId === task.id ? (
                            <div className="flex gap-2">
                              <input
                                type="text"
                                value={editTitle}
                                onChange={(e) => setEditTitle(e.target.value)}
                                onKeyDown={(e) => e.key === 'Enter' && saveEdit(task.id)}
                                className="flex-1 px-3 py-1.5 rounded-xl border border-primary/30 focus:outline-none focus:ring-2 focus:ring-primary/20 bg-white"
                                autoFocus
                              />
                              <button onClick={() => saveEdit(task.id)} className="text-sm font-medium text-white px-4 py-1.5 bg-primary hover:bg-blue-600 transition-colors rounded-xl shadow-sm">Save</button>
                              <button onClick={cancelEdit} className="text-sm font-medium text-slate-600 px-4 py-1.5 bg-slate-100 hover:bg-slate-200 transition-colors rounded-xl">Cancel</button>
                            </div>
                          ) : (
                            <h3 className={`font-semibold text-lg leading-snug transition-all truncate ${task.completed ? 'text-slate-400 line-through' : 'text-slate-800'
                              }`}>
                              {task.title}
                            </h3>
                          )}

                          <div className="flex flex-wrap items-center gap-2 mt-2">
                            <span className="inline-flex items-center px-2.5 py-1 rounded-lg text-xs font-semibold bg-slate-100 text-slate-600 tracking-wide">
                              {task.category}
                            </span>
                            <span className={`inline-flex items-center px-2.5 py-1 rounded-lg text-xs font-semibold border tracking-wide ${getPriorityColor(task.priority)}`}>
                              {task.priority}
                            </span>
                            {task.dueDate && (
                              <span className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-500 bg-slate-50 px-2.5 py-1 rounded-lg border border-slate-100">
                                <Calendar className="w-3.5 h-3.5" />
                                {new Date(task.dueDate).toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' })}
                              </span>
                            )}
                          </div>
                        </div>
                      </div>

                      <div className="flex items-center justify-end gap-2 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity duration-200">
                        <button
                          onClick={() => startEditing(task)}
                          className="p-2.5 text-slate-400 hover:text-primary hover:bg-blue-50 rounded-xl transition-all"
                          title="Edit task"
                        >
                          <Edit2 className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => deleteTask(task.id)}
                          className="p-2.5 text-slate-400 hover:text-destructive hover:bg-destructive/10 rounded-xl transition-all"
                          title="Delete task"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Sidebar / Add Task */}
          <div className="lg:col-span-4">
            <div className="bg-white rounded-3xl shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-slate-200 p-6 sticky top-8">
              <h2 className="text-lg font-bold text-slate-900 mb-6 flex items-center gap-2">
                <Plus className="w-5 h-5 text-primary" />
                Create New Task
              </h2>
              <form onSubmit={addTask} className="space-y-5">
                <div className="space-y-2">
                  <label htmlFor="title" className="text-sm font-semibold text-slate-700">Task Title</label>
                  <input
                    id="title"
                    type="text"
                    value={newTaskTitle}
                    onChange={(e) => setNewTaskTitle(e.target.value)}
                    placeholder="What needs to be done?"
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all duration-200 text-slate-900 placeholder:text-slate-400 shadow-sm"
                    required
                  />
                </div>

                <div className="space-y-4">
                  <div className="space-y-2">
                    <label className="text-sm font-semibold text-slate-700 flex items-center gap-1.5">
                      <Tag className="w-4 h-4 text-slate-400" /> Category
                    </label>
                    <select
                      value={newTaskCategory}
                      onChange={(e) => setNewTaskCategory(e.target.value)}
                      className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all duration-200 text-slate-700 cursor-pointer appearance-none shadow-sm"
                    >
                      {CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
                    </select>
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm font-semibold text-slate-700 flex items-center gap-1.5">
                      <AlertCircle className="w-4 h-4 text-slate-400" /> Priority
                    </label>
                    <select
                      value={newTaskPriority}
                      onChange={(e) => setNewTaskPriority(e.target.value)}
                      className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all duration-200 text-slate-700 cursor-pointer appearance-none shadow-sm"
                    >
                      {PRIORITIES.map(p => <option key={p} value={p}>{p}</option>)}
                    </select>
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm font-semibold text-slate-700 flex items-center gap-1.5">
                      <Calendar className="w-4 h-4 text-slate-400" /> Due Date
                    </label>
                    <input
                      type="date"
                      value={newTaskDate}
                      onChange={(e) => setNewTaskDate(e.target.value)}
                      className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all duration-200 text-slate-700 cursor-pointer shadow-sm"
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={!newTaskTitle.trim()}
                  className="w-full flex items-center justify-center gap-2 bg-primary hover:bg-blue-600 text-white py-3.5 px-6 rounded-xl font-semibold transition-all duration-200 active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed shadow-md shadow-primary/20 hover:shadow-lg hover:shadow-primary/30 mt-2"
                >
                  <Plus className="w-5 h-5" />
                  Add Task
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
