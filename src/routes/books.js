export default async function bookRoutes(app) {
    //Schemas simples de validação (JSON Schema)
    const bookBodySchema = {
        type: 'object',
        required: ['title', 'autor'],
        properties: {
            title: {type: 'string', minLenght: 1},
            author: {type: 'string', minLenght: 1}
        }
    };

    const idParamSchema = {
        type: 'object',
        requeired: ['id'],
        properties: {
            // Mantemos como string e convertemos manualmente
            id: {type: 'string', pattern: '^[0-9]+$'}
        }
    };

    // Create
    app.post('/books', { schema: {bookBodySchema}}, async (req, reply) => {
        const {title, author} = req.body;
        const book = await app.prisma.book.create({ data: {title, author}});
        return reply.code(201).send(book);
    });

    // Read
    app.get('/books',async(req, reply) => {
        const books = await app.prisma.book.findMany({
            orderBy: {id: 'asc'}
        });
        return reply.send(books);
    });
}