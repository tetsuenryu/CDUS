
import { thisTicket, ticketRegister } from "../../types/ticketType";
const url_local = process.env.DATABASE_URL;
const url_remote = process.env.DATABASE_REMOTE_URL;
//let the ticket arise from ashes of dissapointment
export async function ariseTicket(ticket_raw:ticketRegister){
    let time_Stamp  = new Date().toISOString();
     let last_id_from_db = 0;
    let n_id = crypto.randomUUID() ;
    let ticket_payload : thisTicket = {
        id: n_id,
        title: ticket_raw.title,
        description: ticket_raw.description,
        department: ticket_raw.department,
        priority: ticket_raw.priority,
        category: ticket_raw.category,
        status: ticket_raw.status,
        createdAt: time_Stamp, 
        updatedAt: time_Stamp,
    };
// console.log(ticket_payload);

}