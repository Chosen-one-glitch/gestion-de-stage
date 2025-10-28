export interface Production {
  id: number
  title: string
  director: string
  status: "Pre-Production" | "In Rehearsal" | "Performance" | "Closed"
  startDate: string
  endDate: string
  venue: string
  description?: string
  castCount: number
  crewCount: number
}

export interface Person {
  id: number
  name: string
  email: string
  phone: string
  role: string
  production?: string
  status: "Active" | "Rehearsal" | "Pre-Production" | "Inactive"
}

export interface CastMember extends Person {
  character?: string
}

export interface CrewMember extends Person {
  department: string
}

export interface Task {
  id: number
  title: string
  description: string
  priority: "low" | "medium" | "high"
  status: "pending" | "in-progress" | "completed"
  dueDate: string
  assignee: string
  production: string
  completed: boolean
}

export interface Equipment {
  id: number
  name: string
  category: string
  status: "available" | "in-use" | "maintenance" | "retired"
  condition: "excellent" | "good" | "fair" | "poor"
  location: string
  lastMaintenance: string
  assignedTo?: string
  production?: string
}

export interface ScheduleEvent {
  id: number
  title: string
  production: string
  date: string
  startTime: string
  endTime: string
  location: string
  type: "rehearsal" | "fitting" | "meeting" | "performance" | "tech"
  attendees: string[]
  description?: string
}
