//for creating a new ticket
export type ticketRegister = {
   
    title: string;
    description: string;
    department: "technical" | "non-technical";
    priority: "low" | "medium" | "high" | "critical";
    category: "technical" | "administration" | "accounts";
    status: "open" | "in_progress" | "resolved" | "closed";
  
}
//for fetching or holding a ticket data
export type thisTicket = {
    id: string;
    title: string;
    description: string;
    department: "technical" | "non-technical";
    priority: "low" | "medium" | "high" | "critical";
    category: "technical" | "administration" | "accounts";
    status: "open" | "in_progress" | "resolved" | "closed";
    createdAt: string;
    updatedAt: string;
}
