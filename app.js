async function ObteberPost() {
    try{
        const response = await fetch("https://jsonplaceholder.typicode.com/posts");
        const datos = await response.json();
        return datos;
        console.log(datos);
    }catch(error){
        console.error("Ocurrio un error:",error.message)
    }
}

async function ObteberComentarios() {
    try{
        const response = await fetch("https://jsonplaceholder.typicode.com/comments");
        const comentarios = await response.json();
        return comentarios;
        console.log(comentarios);
    }catch(error){
        console.error("Ocurrio un error:",error.message)
    }
}

function filtrarComentarios(comentarios, palabraClave) {
    return comentarios.filter(com => com.body.includes(palabraClave));
}

async function mostrarPostsYComentarios() {
    try {

    const posts = await ObteberPost();
    const comentarios = await ObteberComentarios();

    posts.forEach(post => {
        const comentariosDelPost = comentarios.filter(com => com.postId === post.id);

        console.log(`Post: ${post.title}`);
        console.log(`Contenido: ${post.body}`);
        console.log('Comentarios:');
        comentariosDelPost.forEach(com => {
            console.log(`- ${com.name}: ${com.body}`);
        });
    });
    } catch (error) {
    console.error('Hubo un error al obtener los datos:', error);
    }
}

mostrarPostsYComentarios();

