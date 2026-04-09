using { support as s } from '../db/schema';


service SupportService {
    entity Tickets        as projection on s.Ticket;
    entity Clients        as projection on s.Client;
    entity ClientAddresses as projection on s.ClientAddress;
    entity TicketMessages as projection on s.TicketMessage;
    entity TicketStatuses as projection on s.TicketStatus;
    entity Priorities     as projection on s.Priority;
}
annotate SupportService with @(requires: 'support');


service AdminService {
    entity Tickets        as projection on s.Ticket;
    entity Clients        as projection on s.Client;
    entity ClientAddresses as projection on s.ClientAddress;
    entity TicketMessages as projection on s.TicketMessage;
    entity TicketStatuses as projection on s.TicketStatus;
    entity Priorities     as projection on s.Priority;
}
annotate AdminService with @(requires: 'admin');

