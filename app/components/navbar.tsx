import { ShoppingCart, MapPinned, Eclipse, User } from "lucide-react";

export function NavBar() {
    return (
        <nav className="py-4 text-[#000000] border-b">
            <div className="flex items-center justify-between w-full max-w-[1140px] mx-auto border-b pb-2 mb-2 text-sm">
                <p>Ir para o conteúdo</p>
                <div className="flex items-center gap-2.5">
                    <p>Acessibilidade</p>
                    <Eclipse size={16} />
                    <p>A+</p>
                    <p>A-</p>
                </div>
            </div>

            <nav className="flex items-center justify-between px-28">
                <div className="flex items-center gap-4">
                    <div className="text-[#E30613]">
                        <img src="/logo-sky.png" alt="sky logo" className="w-20" />
                    </div>
                    <div className="flex items-center gap-4">
                        <a href="" className="hover:text-[#D81E05] transition duration-300 ease-in-out font-semibold">TV e streaming</a>
                        <a href="" className="hover:text-[#D81E05] transition duration-300 ease-in-out font-semibold">Internet</a>
                        <a href="" className="hover:text-[#D81E05] transition duration-300 ease-in-out font-semibold">Serviços</a>
                        <a href="" className="hover:text-[#D81E05] transition duration-300 ease-in-out font-semibold">Ajuda</a>
                        <a href="" className="hover:text-[#D81E05] transition duration-300 ease-in-out font-semibold">Blog</a>
                    </div>
                </div>
                <div className="flex items-center gap-2">
                    <MapPinned size={16} className="hover:text-[#D81E05] transition duration-300 ease-in-out cursor-pointer" />
                    <ShoppingCart size={16} className="hover:text-[#D81E05] transition duration-300 ease-in-out cursor-pointer" />
                    <button className="flex gap-2 items-center py-1.5 px-3 border border-gray-300 rounded-full font-semibold">
                        <User size={16}/>
                        Já sou cliente
                    </button>
                </div>
            </nav>
        </nav>
    );
}