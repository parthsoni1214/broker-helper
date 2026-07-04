import { useState, useEffect } from "react";
import { useLanguage } from "@/lib/i18n";
import { getTasks, saveTask, deleteTask, getClients, getProperties, Task, Client, generateId } from "@/lib/storage";
import { Plus, Check, Clock, Phone, MessageCircle, Trash2, X, CalendarCheck } from "lucide-react";
import * as Dialog from "@radix-ui/react-dialog";

export default function Tasks() {
  const { t } = useLanguage();
  const [tasks, setTasks] = useState<Task[]>([]);
  const [isAddTaskOpen, setIsAddTaskOpen] = useState(false);
  const today = new Date().toISOString().split('T')[0];

  useEffect(() => {
    loadTasks();
  }, []);

  const loadTasks = () => {
    const allTasks = getTasks();
    // Show today's tasks + overdue incomplete tasks
    const filtered = allTasks.filter(
      task => task.date === today || (!task.completed && task.date < today)
    );
    filtered.sort((a, b) => a.time.localeCompare(b.time));
    setTasks(filtered);
  };

  const toggleComplete = (task: Task) => {
    saveTask({ ...task, completed: !task.completed });
    loadTasks();
  };

  const handleRemove = (id: string) => {
    deleteTask(id);
    loadTasks();
  };

  // Look up a client by name or id for action buttons
  const getClient = (task: Task): Client | undefined => {
    const clients = getClients();
    // Try by id first, then by name as fallback
    return clients.find(c => c.id === task.clientId) || clients.find(c => c.name === task.clientName);
  };

  return (
    <div className="flex flex-col w-full h-full pb-8">
      {/* Header */}
      <div className="bg-white p-4 sticky top-0 z-10 border-b border-gray-200 shadow-sm flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-extrabold text-gray-900">{t('todaysWork')}</h1>
          <p className="text-gray-500 font-medium text-sm mt-0.5">
            {new Date().toLocaleDateString('en-IN', { weekday: 'long', day: 'numeric', month: 'short', year: 'numeric' })}
          </p>
        </div>
        <button
          onClick={() => setIsAddTaskOpen(true)}
          className="bg-primary text-white rounded-xl font-bold flex items-center gap-2 hover:bg-primary/90 active:scale-95 transition-transform shadow-sm min-w-[44px] min-h-[44px] px-4 justify-center"
        >
          <Plus size={20} strokeWidth={3} />
          <span className="hidden sm:inline">{t('addTask')}</span>
        </button>
      </div>

      <div className="p-4 space-y-4">
        {tasks.length === 0 ? (
          <div className="text-center py-16 px-4">
            <div className="bg-blue-50 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4">
              <CalendarCheck size={40} className="text-blue-300" strokeWidth={2} />
            </div>
            <p className="text-xl text-gray-500 font-bold">{t('noTasks')}</p>
            <p className="text-gray-400 mt-2">{t('tapAddTask')}</p>
          </div>
        ) : (
          tasks.map(task => {
            const client = getClient(task);
            const isOverdue = !task.completed && task.date < today;

            return (
              <div
                key={task.id}
                className={`bg-white border-2 rounded-2xl overflow-hidden shadow-sm transition-all ${
                  task.completed
                    ? 'opacity-60 border-gray-100 bg-gray-50'
                    : isOverdue
                    ? 'border-red-200'
                    : 'border-gray-200'
                }`}
              >
                <div className="p-4">
                  <div className="flex gap-4">
                    {/* Done toggle */}
                    <div className="flex-shrink-0 pt-0.5">
                      <button
                        onClick={() => toggleComplete(task)}
                        className={`w-11 h-11 rounded-full border-2 flex items-center justify-center transition-colors ${
                          task.completed
                            ? 'bg-green-500 border-green-500 text-white'
                            : 'border-gray-300 hover:border-primary'
                        }`}
                      >
                        <Check size={20} strokeWidth={3} className={task.completed ? '' : 'text-transparent'} />
                      </button>
                    </div>

                    <div className="flex-grow min-w-0">
                      {/* Time badge + delete */}
                      <div className="flex justify-between items-center mb-2">
                        <div className={`flex items-center gap-1.5 text-sm font-bold px-2.5 py-1 rounded-md ${
                          task.completed
                            ? 'bg-gray-200 text-gray-600'
                            : isOverdue
                            ? 'bg-red-100 text-red-700'
                            : 'bg-blue-50 text-blue-700'
                        }`}>
                          <Clock size={14} />
                          {task.time || t('anytime')}
                          {isOverdue && <span className="ml-1">({t('overdue')})</span>}
                        </div>
                        <button
                          onClick={() => handleRemove(task.id)}
                          className="text-gray-300 hover:text-red-500 min-w-[44px] min-h-[44px] flex items-center justify-center"
                        >
                          <Trash2 size={18} />
                        </button>
                      </div>

                      {/* Content */}
                      <div className={task.completed ? 'line-through text-gray-400' : ''}>
                        {task.clientName && (
                          <p className="font-bold text-gray-900 text-lg leading-tight">{task.clientName}</p>
                        )}
                        {task.propertyName && (
                          <p className="text-gray-600 font-medium mt-0.5 flex items-center gap-1.5">
                            <span className="w-1.5 h-1.5 rounded-full bg-gray-400 inline-block shrink-0" />
                            {task.propertyName}
                          </p>
                        )}
                        {task.notes && (
                          <p className="text-gray-500 mt-2 text-sm bg-gray-50 p-2.5 rounded-lg border border-gray-100">
                            {task.notes}
                          </p>
                        )}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Action buttons — call & WhatsApp for client */}
                {!task.completed && client && (
                  <div className="border-t border-gray-100 grid grid-cols-2 divide-x divide-gray-100">
                    <a
                      href={`tel:${client.phone}`}
                      className="flex items-center justify-center gap-2 py-3.5 text-blue-700 font-bold bg-blue-50/60 hover:bg-blue-50 active:bg-blue-100 transition-colors text-sm"
                    >
                      <Phone size={18} /> {t('call')}
                    </a>
                    <a
                      href={`https://wa.me/91${client.phone.replace(/\D/g, '').replace(/^0/, '')}`}
                      target="_blank"
                      rel="noreferrer"
                      className="flex items-center justify-center gap-2 py-3.5 text-green-700 font-bold bg-green-50/60 hover:bg-green-50 active:bg-green-100 transition-colors text-sm"
                    >
                      <MessageCircle size={18} /> {t('whatsapp')}
                    </a>
                  </div>
                )}

                {/* Mark done button when not completed and no client */}
                {!task.completed && !client && (
                  <div className="border-t border-gray-100">
                    <button
                      onClick={() => toggleComplete(task)}
                      className="w-full flex items-center justify-center gap-2 py-3.5 text-green-700 font-bold bg-green-50/60 hover:bg-green-50 active:bg-green-100 transition-colors text-sm"
                    >
                      <Check size={18} /> {t('markDone')}
                    </button>
                  </div>
                )}
              </div>
            );
          })
        )}
      </div>

      <AddTaskModal
        isOpen={isAddTaskOpen}
        onClose={() => setIsAddTaskOpen(false)}
        onSaved={loadTasks}
      />
    </div>
  );
}

function AddTaskModal({ isOpen, onClose, onSaved }: { isOpen: boolean; onClose: () => void; onSaved: () => void }) {
  const { t } = useLanguage();
  const [formData, setFormData] = useState({
    time: "10:00",
    clientName: "",
    propertyName: "",
    notes: "",
    date: new Date().toISOString().split('T')[0]
  });

  const clients = getClients();
  const properties = getProperties();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.clientName && !formData.notes) return;

    const matchedClient = clients.find(c => c.name === formData.clientName);
    const matchedProperty = properties.find(p => p.name === formData.propertyName);

    const task: Task = {
      id: generateId(),
      ...formData,
      clientId: matchedClient?.id || "",
      propertyId: matchedProperty?.id || "",
      completed: false,
      createdAt: new Date().toISOString()
    };

    saveTask(task);
    onSaved();
    onClose();
    setFormData({
      time: "10:00", clientName: "", propertyName: "", notes: "",
      date: new Date().toISOString().split('T')[0]
    });
  };

  const inputClass = "w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3.5 text-base font-medium text-gray-900 focus:outline-none focus:ring-2 focus:ring-primary focus:bg-white";
  const labelClass = "block text-sm font-bold text-gray-700 mb-1.5 ml-1";

  return (
    <Dialog.Root open={isOpen} onOpenChange={onClose}>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 bg-black/50 z-[100] backdrop-blur-sm" />
        <Dialog.Content className="fixed bottom-0 left-0 right-0 bg-white rounded-t-3xl p-5 z-[101] shadow-2xl focus:outline-none max-h-[90vh] overflow-y-auto">
          <div className="w-12 h-1.5 bg-gray-200 rounded-full mx-auto mb-5" />

          <div className="flex justify-between items-center mb-6">
            <h2 className="text-2xl font-bold text-gray-900">{t('addTask')}</h2>
            <button onClick={onClose} className="p-2.5 bg-gray-100 rounded-full text-gray-600 active:bg-gray-200 min-w-[44px] min-h-[44px] flex items-center justify-center">
              <X size={20} />
            </button>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className={labelClass}>{t('date')}</label>
                <input
                  type="date"
                  value={formData.date}
                  onChange={e => setFormData({ ...formData, date: e.target.value })}
                  className={inputClass}
                  required
                />
              </div>
              <div>
                <label className={labelClass}>{t('time')}</label>
                <input
                  type="time"
                  value={formData.time}
                  onChange={e => setFormData({ ...formData, time: e.target.value })}
                  className={inputClass}
                />
              </div>
            </div>

            <div>
              <label className={labelClass}>{t('client')}</label>
              <input
                list="task-clients"
                value={formData.clientName}
                onChange={e => setFormData({ ...formData, clientName: e.target.value })}
                className={inputClass}
                placeholder={t('typeOrSelect')}
              />
              <datalist id="task-clients">
                {clients.map(c => <option key={c.id} value={c.name} />)}
              </datalist>
            </div>

            <div>
              <label className={labelClass}>{t('property')} ({t('optional')})</label>
              <input
                list="task-properties"
                value={formData.propertyName}
                onChange={e => setFormData({ ...formData, propertyName: e.target.value })}
                className={inputClass}
                placeholder={t('typeOrSelect')}
              />
              <datalist id="task-properties">
                {properties.map(p => <option key={p.id} value={p.name} />)}
              </datalist>
            </div>

            <div>
              <label className={labelClass}>{t('notes')}</label>
              <textarea
                value={formData.notes}
                onChange={e => setFormData({ ...formData, notes: e.target.value })}
                className={`${inputClass} min-h-[80px] resize-none`}
                placeholder={t('whatNeedsDone')}
              />
            </div>

            <button
              type="submit"
              className="w-full bg-primary text-white py-4 rounded-xl font-bold text-lg mt-2 active:bg-primary/90 min-h-[56px]"
            >
              {t('saveTask')}
            </button>
          </form>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
