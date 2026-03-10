1. Techstacks
    - Use redis to save data (Learning purpose: Using RedisJSON / simple stringified JSON)
    - Use react to build a web application (Next.js is recommended for easy Vercel deploy)
    - Use nodejs to build a backend server (Next.js API routes or separate Express app if preferred)
    - Use tailwindcss to style the web application
    - Use three.js to build a 3d web application (Focus on Product Detail Page for performance)
    - Use vercel to deploy the application

2. Requirements
    - To build a web application that can list favorites things we can add, delete, update, and search
    - The application should be able to run in vercel
    - The application contains UI/UX 3d for beautiful motion and animation. 
        - Note: For learning, keep 3D effects minimal on the List Page (PLP) to avoid lag, and focus heavy 3D on the Detail Page (PDP).
    - We save data in redis (Since it's for 1 user, no Auth required. Just a single admin access)
    - Images: Can use external links (Imgur, etc.) or integrate a free Cloudinary/Vercel Blob tier since Redis can't store image files.

3. Models
    the things means: 
    - name: string
    - description: string
    - images: string[] (Store external URLs here)
    - url: string
    - category: string
    - tags: string[]
    - rating: number (1-5)
    - created_at: string (ISO-8601)
    - updated_at: string (ISO-8601)
    - is_deleted: boolean (Since it's 1 user, can consider Hard Delete to save Redis RAM, but Soft Delete is fine for learning)
    - deleted_at: string (ISO-8601)

4. Screen
    - Please make it with 3d and 2d and make this beautifully animation
    - In PLP -> Use CSS/Tailwind 2D smooth animations with lightweight 3D accents.
    - In PDP -> Make it fully 3D and smooth animation (using React Three Fiber / Three.js).