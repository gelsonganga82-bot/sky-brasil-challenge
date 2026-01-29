import { Facebook, Instagram, Twitter, Youtube } from "lucide-react";

export function Footer () {
    return (
        <footer className="w-full bg-gray-100 py-6 mt-12">
            <div className="w-full max-w-[1140px] mx-auto">
                <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4">
                    <div className="">
                        <img src="/logo-sky.png" alt="logo sky" className="w-20" />
                        <div className="flex items-center gap-2 mt-2">
                            <Facebook size={22} />
                            <Twitter size={22} />
                            <Youtube size={22} />
                            <Instagram size={22} />
                        </div>
                    </div>
                    <div>
                        <h1 className="font-sans font-semibold">Sobre</h1>
                        <ul className="flex flex-col gap-1 mt-2 text-sm text-gray-600">
                            <li>Nossa História</li>
                            <li>Premios</li>
                            <li>Imprensa</li>
                            <li>Promoções</li>
                            <li>Seja um credenciado</li>
                        </ul>
                    </div>
                    <div>
                        <h1 className="font-sans font-semibold">Ajuda</h1>
                        <ul className="flex flex-col gap-1 mt-2 text-sm text-gray-600">
                            <li>Perguntas Frequente</li>
                            <li>Central de ajuda</li>
                            <li>Dúvidas Tecnicas</li>
                            <li>Manuais</li>
                            <li>Contratos gerais</li>
                        </ul>
                    </div>
                    <div>
                        <h1 className="font-sans font-semibold">Nossos Compromisso</h1>
                        <ul className="flex flex-col gap-1 mt-2 text-sm text-gray-600">
                            <li>Responsabilidade social</li>
                            <li>Proteção de dados da SKY</li>
                            <li>Acessibilidade</li>
                            <li>Segurança Cibernética</li>
                            <li>Portal de Interrupção de serviço</li>
                        </ul>
                    </div>
                </div>
            </div>
            <div className="max-w-[1140px] mx-auto text-center text-sm text-gray-600 mt-6">
                <p>&copy; 2024 Sky Brasil. Todos os direitos reservados.</p>
            </div>
        </footer>
    );
}