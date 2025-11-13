const HOST = 'http://127.0.0.1'
const PORT = '8000'

export async function getBlogs(){
    
    const data = await fetch('https://api.vercel.app/blog')
    const blogs = await data.json();

    console.log('Fetched products in getProducts:', blogs);
    return blogs;


}

export async function getProducts(){
    
    const response = await fetch(`${HOST}:${PORT}/api/testGetProducts/`)
    const {products} = await response.json();
    
    // await new Promise(resolve => setTimeout(resolve, 3000)); // Simulate a 2-second delay
    // console.log('Fetched products in getProducts:', products);

    return products;


}