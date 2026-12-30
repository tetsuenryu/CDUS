import { FastifyInstance } from "fastify";
import { ticketRegister } from "../../types/ticketType";
import { ariseTicket } from "../services/ticketProcessing";
export async  function ticketRegisterApi (AppServer:FastifyInstance){
AppServer.post<{ Body: ticketRegister }>(
    "/api/tickets",
    {
        schema: {
            body: {
                type: "object",
                additionalProperties: false,
                required: ["title", "description", "priority", "category","department"],
                properties: {
                    title: {
                        type: "string",
                        minLength: 3,
                        maxLength: 120,
                    },
                    description: {
                        type: "string",
                        minLength: 10,
                        maxLength: 1000,
                    },
                    priority: {
                        type: "string",
                        enum: ["low", "medium", "high", "critical"],
                    },
                    category: {
                        type: "string",
                        enum: ["technical", "administration", "accounts"],
                    },
                    department:{
                        type:"string",
                        enum: ["technical", "non-technical"],
                    }
                },
            },
        },
    },
    function(request, reply) {
        const ticketData :ticketRegister  = {
            title: request.body.title,
            description: request.body.description,
            priority: request.body.priority,
            category: request.body.category,
            department: request.body.department,
            status: "open",
        }
        // console.log("Received title:", request.body);
        // console.log("Runtime type:", typeof title);

        if (!ticketData.title.trim() && !ticketData.description.trim()) {
            return reply.code(400).send({
                success: false,
                message: "No input was given",
            });
        }
        // console.log("type of data body is " + typeof (request.));
        ariseTicket(ticketData);
        return reply.code(201).send({
            success: true,
            message: "Ticket Created Succesfully",
        });

    },
);
}
