// El código del servidor no se sirve como archivo público.
export const onRequest = () => new Response("No encontrado", { status: 404 });
