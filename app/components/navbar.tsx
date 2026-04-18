import Link from "next/link";

export default function Navbar() {
    return(
        <div className="h-14 w-full border-b flex px-5 items-center justify-between fixed bg-background">
            <Link href="/">
                <h1 className="text-lg font-semibold tracking-tight"> Rayhan Kyananda Widodo</h1>
             </Link>

             <div className="flex gab-x-5">
                 <Link href="/" className="hover:underline">home</Link>
                 <Link href="/Project" className="hover:underline">Project
                 </Link> 
             </div>
         </div>   
    )
}