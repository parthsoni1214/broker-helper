export type Property = {
  id: string;
  name: string;
  area: string;
  society: string;
  address: string;
  rent: number;
  deposit: number;
  bhk: string;
  tenantType: "Family" | "Bachelor" | "Both";
  ownerName: string;
  ownerPhone: string;
  status: "Available" | "Rented" | "Booked";
  notes: string;
  photos: string[];
  videos: string[];
  createdAt: string;
};

export type Client = {
  id: string;
  name: string;
  phone: string;
  budget: number;
  preferredArea: string;
  bhk: string;
  tenantType: "Family" | "Bachelor" | "Both";
  reminderDate: string;
  notes: string;
  createdAt: string;
};

export type Task = {
  id: string;
  time: string;
  clientId: string;
  clientName: string;
  propertyId: string;
  propertyName: string;
  notes: string;
  date: string;
  completed: boolean;
  createdAt: string;
};

export const generateId = () => Date.now().toString(36) + Math.random().toString(36).slice(2);

function safeRead<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

function safeWrite(key: string, value: unknown): void {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch (e) {
    // Storage quota exceeded or other error — silently fail
    console.warn(`[storage] Could not write "${key}":`, e);
  }
}

export const getProperties = (): Property[] => safeRead<Property[]>('broker_properties', []);
export const saveProperty = (p: Property) => {
  const props = getProperties();
  const idx = props.findIndex(x => x.id === p.id);
  if (idx >= 0) props[idx] = p;
  else props.push(p);
  safeWrite('broker_properties', props);
};
export const deleteProperty = (id: string) => {
  safeWrite('broker_properties', getProperties().filter(p => p.id !== id));
};

export const getClients = (): Client[] => safeRead<Client[]>('broker_clients', []);
export const saveClient = (c: Client) => {
  const clients = getClients();
  const idx = clients.findIndex(x => x.id === c.id);
  if (idx >= 0) clients[idx] = c;
  else clients.push(c);
  safeWrite('broker_clients', clients);
};
export const deleteClient = (id: string) => {
  safeWrite('broker_clients', getClients().filter(c => c.id !== id));
};

export const getTasks = (): Task[] => safeRead<Task[]>('broker_tasks', []);
export const saveTask = (t: Task) => {
  const tasks = getTasks();
  const idx = tasks.findIndex(x => x.id === t.id);
  if (idx >= 0) tasks[idx] = t;
  else tasks.push(t);
  safeWrite('broker_tasks', tasks);
};
export const deleteTask = (id: string) => {
  safeWrite('broker_tasks', getTasks().filter(t => t.id !== id));
};
