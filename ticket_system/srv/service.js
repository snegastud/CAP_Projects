const cds = require('@sap/cds');

module.exports = cds.service.impl(function () {

    const { Tickets, TicketStatus } = this.entities;

    this.before('CREATE', 'Tickets', async (req) => {
        await setStatus(req);
    });

    
    this.before('UPDATE', 'Tickets', async (req) => {

        const ticketId = req.data.ID;
        if (!ticketId) return;

    
        if (!req.data.subject) {
            const existing = await cds.transaction(req).run(
                SELECT.one.from(Tickets).where({ ID: ticketId })
            );
            if (existing) req.data.subject = existing.subject;
        }

        
        const closed = await cds.transaction(req).run(
            SELECT.one.from(Tickets)
                  .where({ ID: ticketId })
                  .columns('status') 
        );

        if (closed && closed.status === 'C') {
            return req.reject(400, "Can't modify a closed ticket!");
        }

        
        await setStatus(req);
    });

    
    async function setStatus(req) {
        if (!req.data.subject) return;

        let isNew = req.data.subject.match(/new/i);

        
        const statusCode = isNew ? 'N' : 'I';

        
        req.data.status = { code: statusCode };
    }
});
