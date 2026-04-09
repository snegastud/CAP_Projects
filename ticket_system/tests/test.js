const cds = require('@sap/cds');

describe('SupportService in-memory full tests', () => {

    let db, Clients, Tickets, TicketMessages, ClientAddresses, Priorities, TicketStatuses;

    beforeAll(async () => {
        const model = await cds.load('db/schema.cds');

        db = await cds.connect.to({
            kind: 'sql',
            model,
            credentials: { database: ':memory:' }
        });

        await cds.deploy(model).to(db);

        Clients         = db.entities.Client;
        Tickets         = db.entities.Ticket;
        TicketMessages  = db.entities.TicketMessage;
        ClientAddresses = db.entities.ClientAddress;
        Priorities      = db.entities.Priority;
        TicketStatuses  = db.entities.TicketStatus;
    });

    beforeEach(async () => {
        // Clear all tables so each test starts fresh
        await cds.tx(db).run(DELETE.from(TicketMessages));
        await cds.tx(db).run(DELETE.from(Tickets));
        await cds.tx(db).run(DELETE.from(ClientAddresses));
        await cds.tx(db).run(DELETE.from(Clients));
        await cds.tx(db).run(DELETE.from(Priorities));
        await cds.tx(db).run(DELETE.from(TicketStatuses));
    });

    afterAll(() => {
        console.log('All tests finished. In-memory DB is automatically cleaned up by CAP.');
    });

    

    test('should create a new client', async () => {
        const clientData = {
            clientID: 'client-001',
            firstName: 'John',
            lastName: 'Doe',
            email: 'john@example.com',
            phone: '1234567890'
        };

        await cds.tx(db).run(INSERT.into(Clients).entries(clientData));

        const inserted = await cds.tx(db).run(
            SELECT.one.from(Clients).where({ clientID: clientData.clientID })
        );

        expect(inserted).toBeDefined();
        expect(inserted.firstName).toBe('John');
    });

    test('should create a client address', async () => {
        
        await cds.tx(db).run(INSERT.into(Clients).entries({
            clientID: 'client-001',
            firstName: 'John',
            lastName: 'Doe'
        }));

        const addressData = {
            ID: 'address-001',
            client: { clientID: 'client-001' },
            street: '123 Main St',
            city: 'Chennai',
            postalCode: '600001',
            country: 'India'
        };

        await cds.tx(db).run(INSERT.into(ClientAddresses).entries(addressData));

        const inserted = await cds.tx(db).run(
            SELECT.one.from(ClientAddresses).where({ street: '123 Main St' })
        );

        expect(inserted).toBeDefined();
        expect(inserted.city).toBe('Chennai');
    });

    test('should create a ticket status', async () => {
        const statusData = { code: 'N', criticality: 1 };
        await cds.tx(db).run(INSERT.into(TicketStatuses).entries(statusData));

        const inserted = await cds.tx(db).run(
            SELECT.one.from(TicketStatuses).where({ code: 'N' })
        );

        expect(inserted).toBeDefined();
        expect(inserted.criticality).toBe(1);
    });

    test('should create a priority', async () => {
        const priorityData = { code: 'M' };
        await cds.tx(db).run(INSERT.into(Priorities).entries(priorityData));

        const inserted = await cds.tx(db).run(
            SELECT.one.from(Priorities).where({ code: 'M' })
        );

        expect(inserted).toBeDefined();
    });

    test('should create a ticket for client', async () => {
       
        await cds.tx(db).run(INSERT.into(Clients).entries({
            clientID: 'client-001',
            firstName: 'John',
            lastName: 'Doe'
        }));
        await cds.tx(db).run(INSERT.into(Priorities).entries({ code: 'M' }));
        await cds.tx(db).run(INSERT.into(TicketStatuses).entries({ code: 'N', criticality: 1 }));

        const ticketData = {
            ID: 'ticket-001',
            customer: { clientID: 'client-001' },
            subject: 'New issue reported',
            description: 'Test ticket description',
            urgency: { code: 'M' },
            status: { code: 'N' },
            createdBy: 'tester'
        };

        await cds.tx(db).run(INSERT.into(Tickets).entries(ticketData));

        const inserted = await cds.tx(db).run(
            SELECT.one.from(Tickets).where({ subject: 'New issue reported' })
        );

        expect(inserted).toBeDefined();
        expect(inserted.createdBy).toBe('tester');
    });

    test('should add a message to the ticket', async () => {
        
        await cds.tx(db).run(INSERT.into(Clients).entries({
            clientID: 'client-001',
            firstName: 'John',
            lastName: 'Doe'
        }));
        await cds.tx(db).run(INSERT.into(Priorities).entries({ code: 'M' }));
        await cds.tx(db).run(INSERT.into(TicketStatuses).entries({ code: 'N', criticality: 1 }));
        await cds.tx(db).run(INSERT.into(Tickets).entries({
            ID: 'ticket-001',
            customer: { clientID: 'client-001' },
            subject: 'New issue reported',
            description: 'Test ticket description',
            urgency: { code: 'M' },
            status: { code: 'N' },
            createdBy: 'tester'
        }));

        const messageData = {
            ID: 'msg-001',
            ticket: { ID: 'ticket-001' },
            author: 'support1',
            message: 'We are looking into this issue.'
        };

        await cds.tx(db).run(INSERT.into(TicketMessages).entries(messageData));

        const inserted = await cds.tx(db).run(
            SELECT.one.from(TicketMessages).where({ message: 'We are looking into this issue.' })
        );

        expect(inserted).toBeDefined();
        expect(inserted.author).toBe('support1');
    });

    test('should update ticket subject', async () => {
       
        await cds.tx(db).run(INSERT.into(Clients).entries({
            clientID: 'client-001',
            firstName: 'John',
            lastName: 'Doe'
        }));
        await cds.tx(db).run(INSERT.into(Priorities).entries({ code: 'M' }));
        await cds.tx(db).run(INSERT.into(TicketStatuses).entries({ code: 'N', criticality: 1 }));
        await cds.tx(db).run(INSERT.into(Tickets).entries({
            ID: 'ticket-001',
            customer: { clientID: 'client-001' },
            subject: 'New issue reported',
            description: 'Test ticket description',
            urgency: { code: 'M' },
            status: { code: 'N' },
            createdBy: 'tester'
        }));

        await cds.tx(db).run(
            UPDATE(Tickets).set({ subject: 'Issue in progress' }).where({ ID: 'ticket-001' })
        );

        const updated = await cds.tx(db).run(
            SELECT.one.from(Tickets).where({ ID: 'ticket-001' })
        );

        expect(updated.subject).toBe('Issue in progress');
    });

});