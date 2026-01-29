import { Smartphone, Mail } from "lucide-react";
import { NavBar } from "./components/navbar"
import { Footer } from "./components/footer";

export default function App() {
  return (
    <main className="bg-[#FFFFFF] w-full flex flex-col">
      <NavBar />
      <section className="flex flex-col max-w-[330px] mx-auto w-full mt-8 text-[14px]">
        <h1 className="font-bold text-[18px] font-sans text-center text-black">Contatos</h1>
        <p className="text-center text-gray-500 font-sans text-[16px]">Selecione um contato pra acessar a sua conta</p>
        <div>
          <div className="flex flex-col gap-2 pt-4 pb-2 border-b border-gray-300 text-black">
            <label htmlFor="" className="flex items-center gap-1.5">
              <Smartphone size={16} />
              <p className="font-sans text-[14px] font-medium">Celular</p>
            </label>
            <div className="flex justify-start gap-1.5">
              <input type="checkbox"/>
              <p>*** - 999</p>
            </div>
          </div>

          <div className="flex flex-col gap-2 pt-4 text-black">
            <label htmlFor="" className="flex items-center gap-1.5">
              <Mail size={16} />
              <p className="font-sans text-[14px] font-medium">Celular</p>
            </label>
            <div className="flex justify-start gap-1.5 pb-2 border-b border-gray-300">
              <input type="checkbox"/>
              <p>ana******@gmail.com</p>
            </div>
            <div className="flex justify-start gap-1.5 pb-2 border-b border-gray-300">
              <input type="checkbox"/>
              <p>Joao******@gmail.com</p>
            </div>
          </div>
        </div>
        <p className="text-center text-gray-500 font-sans mt-4">Se precisar trocar estes contatos, vá em <span className="font-semibold text-black">Canal de atendimento</span></p>
        <button className="flex items-center justify-center gap-2 py-1.5 px-3 border border-black/20 rounded-full font-semibold text-white bg-[#E30613] mt-6 hover:bg-[#D81E05] transition duration-300 ease-in-out">
          continuar
        </button>
      </section>
      <Footer />
    </main>
  )
}