/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from "motion/react";
import { 
  Scissors, 
  Clock, 
  MapPin, 
  Phone, 
  Instagram, 
  Facebook, 
  Twitter, 
  ChevronRight, 
  Star,
  CheckCircle2,
  Menu,
  X
} from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const services = [
  {
    title: "Corte Clássico",
    description: "O corte tradicional com tesoura e máquina, finalizado com pomada premium.",
    price: "R$ 60",
    duration: "45 min"
  },
  {
    title: "Barba Completa",
    description: "Desenho da barba com toalha quente e produtos hidratantes.",
    price: "R$ 45",
    duration: "30 min"
  },
  {
    title: "Combo Elite",
    description: "Cabelo e barba com tratamento facial relaxante.",
    price: "R$ 95",
    duration: "75 min"
  },
  {
    title: "Corte Kids",
    description: "Atendimento especial para os pequenos com paciência e estilo.",
    price: "R$ 50",
    duration: "40 min"
  }
];

const testimonials = [
  {
    name: "Ricardo Silva",
    text: "Melhor barbearia da cidade. O atendimento é impecável e o ambiente é muito agradável.",
    rating: 5
  },
  {
    name: "André Santos",
    text: "Profissionais de altíssimo nível. Faço minha barba aqui há 2 anos e não troco por nada.",
    rating: 5
  },
  {
    name: "Marcos Oliveira",
    text: "O Combo Elite é sensacional. Saio renovado toda vez.",
    rating: 5
  }
];

const CONTACT_PHONE = "(99) 98454-5370";
const WHATSAPP_URL = "https://wa.me/5599984545370?text=Olá! Gostaria de agendar um horário na Barbearia Elite.";

export default function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const handleBooking = () => {
    window.open(WHATSAPP_URL, "_blank");
  };

  return (
    <div className="min-h-screen bg-background text-foreground selection:bg-primary selection:text-primary-foreground">
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 border-b border-border bg-background/80 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            <div className="flex items-center gap-3">
              <Scissors className="w-8 h-8 text-primary" />
              <span className="text-2xl font-serif font-bold tracking-tighter">ELITE</span>
              <img 
                src="https://upload.wikimedia.org/wikipedia/commons/thumb/4/45/Bandeira_do_Maranh%C3%A3o.svg/1200px-Bandeira_do_Maranh%C3%A3o.svg.png" 
                alt="Bandeira do Maranhão" 
                className="h-5 w-auto rounded-sm shadow-sm"
                referrerPolicy="no-referrer"
              />
            </div>
            
            {/* Desktop Nav */}
            <div className="hidden md:flex items-center gap-8">
              {["Serviços", "Galeria", "Sobre", "Contato"].map((item) => (
                <a 
                  key={item}
                  href={`#${item.toLowerCase()}`} 
                  className="relative text-sm font-medium hover:text-primary transition-colors group"
                >
                  {item}
                  <span className="absolute -bottom-1 left-0 w-0 h-px bg-primary transition-all duration-300 group-hover:w-full" />
                </a>
              ))}
              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                <Button 
                  onClick={handleBooking}
                  variant="outline" 
                  className="border-primary text-primary hover:bg-primary hover:text-primary-foreground transition-all duration-300"
                >
                  Agendar Agora
                </Button>
              </motion.div>
            </div>

            {/* Mobile Menu Button */}
            <div className="md:hidden">
              <motion.button 
                whileTap={{ scale: 0.9 }}
                onClick={() => setIsMenuOpen(!isMenuOpen)} 
                className="p-2 text-primary"
              >
                {isMenuOpen ? <X /> : <Menu />}
              </motion.button>
            </div>
          </div>
        </div>

        {/* Mobile Nav */}
        {isMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-background border-b border-border p-4 flex flex-col gap-4 overflow-hidden"
          >
            <a href="#servicos" onClick={() => setIsMenuOpen(false)} className="text-lg font-medium py-2 border-b border-border/50">Serviços</a>
            <a href="#galeria" onClick={() => setIsMenuOpen(false)} className="text-lg font-medium py-2 border-b border-border/50">Galeria</a>
            <a href="#sobre" onClick={() => setIsMenuOpen(false)} className="text-lg font-medium py-2 border-b border-border/50">Sobre</a>
            <a href="#contato" onClick={() => setIsMenuOpen(false)} className="text-lg font-medium py-2">Contato</a>
            <motion.div whileTap={{ scale: 0.98 }}>
              <Button onClick={handleBooking} className="w-full bg-primary text-primary-foreground h-12 text-base">Agendar Agora</Button>
            </motion.div>
          </motion.div>
        )}
      </nav>

      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden pt-20">
        <div className="absolute inset-0 z-0">
          <motion.img 
            src="https://images.unsplash.com/photo-1503951914875-452162b0f3f1?q=80&w=2070&auto=format&fit=crop" 
            alt="Barbershop interior" 
            className="w-full h-full object-cover opacity-40"
            referrerPolicy="no-referrer"
            animate={{ scale: 1.1 }}
            transition={{ 
              duration: 20, 
              repeat: Infinity, 
              repeatType: "reverse",
              ease: "linear" 
            }}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-background/50" />
        </div>

        <div className="relative z-10 max-w-4xl mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <Badge variant="outline" className="mb-6 border-primary text-primary px-4 py-1 text-xs tracking-widest uppercase">
              Estilo & Precisão desde 2015
            </Badge>
            <h1 className="text-6xl md:text-8xl font-serif font-bold mb-6 leading-tight">
              Redefina sua <span className="text-primary italic">Presença</span>
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground mb-10 max-w-2xl mx-auto font-light leading-relaxed">
              Mais que um corte, uma experiência de cuidado e sofisticação. 
              Descubra o padrão Elite de barbearia.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <motion.div 
                className="w-full sm:w-auto"
                whileHover={{ scale: 1.05, filter: "brightness(1.1)" }} 
                whileTap={{ scale: 0.95 }}
                animate={{ 
                  boxShadow: ["0 0 20px rgba(197,160,89,0.2)", "0 0 35px rgba(197,160,89,0.4)", "0 0 20px rgba(197,160,89,0.2)"] 
                }}
                transition={{ 
                  boxShadow: { duration: 2, repeat: Infinity, ease: "easeInOut" }
                }}
              >
                <Button 
                  onClick={handleBooking}
                  size="lg" 
                  className="w-full sm:w-auto bg-primary text-primary-foreground hover:bg-primary/90 px-10 h-16 text-lg font-bold"
                >
                  Agendar Horário
                </Button>
              </motion.div>
              <motion.div 
                className="w-full sm:w-auto"
                whileHover={{ scale: 1.05, backgroundColor: "rgba(245, 242, 237, 0.05)" }} 
                whileTap={{ scale: 0.95 }}
              >
                <Button 
                  onClick={() => document.getElementById('servicos')?.scrollIntoView({ behavior: 'smooth' })}
                  size="lg" 
                  variant="outline" 
                  className="w-full sm:w-auto border-foreground/20 px-10 h-16 text-lg"
                >
                  Ver Serviços
                </Button>
              </motion.div>
            </div>
          </motion.div>
        </div>

        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, duration: 1 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-muted-foreground"
        >
          <span className="text-[10px] uppercase tracking-[0.3em]">Scroll</span>
          <motion.div 
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
            className="w-px h-12 bg-gradient-to-b from-primary to-transparent" 
          />
        </motion.div>
      </section>

      {/* Services Section */}
      <section id="servicos" className="py-32 bg-muted/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-20 items-start">
            <div>
              <h2 className="text-4xl md:text-5xl font-serif font-bold mb-8">
                Nossos <span className="text-primary">Serviços</span>
              </h2>
              <p className="text-muted-foreground mb-12 max-w-md leading-relaxed">
                Oferecemos uma gama completa de serviços de barbearia, utilizando apenas os melhores produtos do mercado mundial.
              </p>
              
              <div className="space-y-6">
                {services.map((service, index) => (
                  <motion.div 
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    whileHover={{ x: 15, scale: 1.01 }}
                    whileTap={{ scale: 0.98 }}
                    transition={{ 
                      type: "spring", 
                      stiffness: 400, 
                      damping: 17,
                      delay: index * 0.1 
                    }}
                    viewport={{ once: true }}
                    className="group cursor-pointer p-4 -mx-4 rounded-xl hover:bg-primary/5 transition-colors"
                    onClick={handleBooking}
                  >
                    <div className="flex justify-between items-end mb-2">
                      <h3 className="text-xl font-serif font-medium group-hover:text-primary transition-colors">
                        {service.title}
                      </h3>
                      <span className="text-primary font-serif text-xl">{service.price}</span>
                    </div>
                    <div className="flex justify-between items-center text-sm text-muted-foreground">
                      <p className="font-light">{service.description}</p>
                      <span className="flex items-center gap-1 shrink-0 ml-4">
                        <Clock className="w-3 h-3" /> {service.duration}
                      </span>
                    </div>
                    <Separator className="mt-4 opacity-50 group-hover:opacity-100 group-hover:bg-primary transition-all" />
                  </motion.div>
                ))}
              </div>
            </div>

            <div className="space-y-8">
              <div className="relative aspect-[4/3] rounded-2xl overflow-hidden group border border-border">
                <iframe 
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3969.213233141139!2d-47.47644462414732!3d-5.535352854944985!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x92da020000000001%3A0x0!2zNcKwMzInMDcuMyJTIDQ3wrAyOCcyNS4yIlc!5e0!3m2!1spt-BR!2sbr!4v1713045000000!5m2!1spt-BR!2sbr" 
                  width="100%" 
                  height="100%" 
                  style={{ border: 0 }} 
                  allowFullScreen={true} 
                  loading="lazy" 
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Localização da Barbearia Elite"
                ></iframe>
                <div className="absolute top-4 right-4">
                  <Badge className="bg-primary text-primary-foreground">Localização Real</Badge>
                </div>
              </div>
              
              <div className="p-8 bg-background/80 backdrop-blur-md rounded-xl border border-border">
                <h4 className="font-serif font-bold text-xl mb-4">Onde nos encontrar</h4>
                <div className="space-y-4">
                  <div className="flex items-start gap-3">
                    <MapPin className="w-5 h-5 text-primary shrink-0 mt-1" />
                    <div>
                      <p className="font-medium">Av. Getúlio Vargas, 1234</p>
                      <p className="text-sm text-muted-foreground">Centro, Imperatriz - MA</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <Phone className="w-5 h-5 text-primary shrink-0" />
                    <p className="font-medium">{CONTACT_PHONE}</p>
                  </div>
                </div>
                <Button onClick={handleBooking} className="w-full mt-6 bg-primary text-primary-foreground">
                  Traçar Rota no Maps
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Gallery Section */}
      <section id="galeria" className="py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-3 gap-16 items-center">
            <div className="lg:col-span-1">
              <Badge variant="outline" className="mb-4 border-primary text-primary">Portfólio</Badge>
              <h2 className="text-4xl md:text-5xl font-serif font-bold mb-6 leading-tight">
                Galeria de <span className="text-primary italic">Estilos</span>
              </h2>
              <p className="text-muted-foreground mb-8 text-lg leading-relaxed">
                Confira alguns dos nossos trabalhos recentes e inspire-se para sua próxima mudança. Cada corte é planejado para realçar sua melhor versão.
              </p>
              <div className="flex flex-col gap-4">
                <Button onClick={handleBooking} className="bg-primary text-primary-foreground w-fit">
                  Agendar meu estilo
                </Button>
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Instagram className="w-4 h-4" />
                  <span>Siga-nos para mais inspirações</span>
                </div>
              </div>
            </div>

            <div className="lg:col-span-2 grid grid-cols-2 sm:grid-cols-3 gap-4">
              {[
                "https://images.unsplash.com/photo-1621605815841-aa897bd07b3d?q=80&w=2070&auto=format&fit=crop",
                "https://images.unsplash.com/photo-1517832606299-7ae9b720a186?q=80&w=2070&auto=format&fit=crop",
                "https://images.unsplash.com/photo-1622286332618-f280219c739c?q=80&w=2070&auto=format&fit=crop",
                "https://images.unsplash.com/photo-1599351431202-1e0f0137899a?q=80&w=1976&auto=format&fit=crop",
                "https://images.unsplash.com/photo-1605497788044-5a32c7078486?q=80&w=1974&auto=format&fit=crop",
                "https://images.unsplash.com/photo-1532710093739-9470acff878f?q=80&w=2070&auto=format&fit=crop"
              ].map((img, i) => (
                <motion.div 
                  key={i}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  whileHover={{ 
                    y: -8,
                    scale: 1.02,
                    transition: { duration: 0.3, ease: "easeOut" }
                  }}
                  transition={{ delay: i * 0.05 }}
                  viewport={{ once: true }}
                  className="aspect-square rounded-lg overflow-hidden group relative cursor-pointer shadow-lg hover:shadow-primary/20 transition-shadow duration-300"
                >
                  <img 
                    src={img} 
                    alt={`Style ${i}`} 
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-primary/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                    <Instagram className="text-white w-8 h-8" />
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-32 bg-muted/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
            <div className="max-w-xl">
              <h2 className="text-4xl font-serif font-bold mb-6">O que nossos <span className="text-primary">clientes</span> dizem</h2>
              <p className="text-muted-foreground">A satisfação de quem confia no nosso trabalho é o nosso maior orgulho.</p>
            </div>
            <div className="flex gap-2">
              <div className="flex items-center gap-1 text-primary">
                <Star className="fill-primary w-5 h-5" />
                <Star className="fill-primary w-5 h-5" />
                <Star className="fill-primary w-5 h-5" />
                <Star className="fill-primary w-5 h-5" />
                <Star className="fill-primary w-5 h-5" />
              </div>
              <span className="font-bold">4.9/5.0</span>
            </div>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((t, i) => (
              <Card key={i} className="bg-background border-border hover:border-primary/50 transition-colors">
                <CardContent className="pt-8">
                  <div className="flex gap-1 mb-4">
                    {[...Array(t.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-primary text-primary" />
                    ))}
                  </div>
                  <p className="text-muted-foreground italic mb-6">"{t.text}"</p>
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center text-[10px] font-bold text-primary">
                      {t.name.split(' ').map(n => n[0]).join('')}
                    </div>
                    <span className="font-medium text-sm">{t.name}</span>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-32">
        <div className="max-w-3xl mx-auto px-4">
          <h2 className="text-4xl font-serif font-bold mb-12 text-center">Dúvidas <span className="text-primary">Frequentes</span></h2>
          <Accordion type="single" collapsible className="w-full">
            <AccordionItem value="item-1" className="border-border group">
              <AccordionTrigger className="text-left hover:text-primary hover:no-underline transition-all">
                <span className="group-hover:translate-x-2 transition-transform duration-300">Preciso agendar com antecedência?</span>
              </AccordionTrigger>
              <AccordionContent className="text-muted-foreground">
                Sim, recomendamos agendar com pelo menos 24h de antecedência para garantir seu horário com o profissional de sua preferência.
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="item-2" className="border-border group">
              <AccordionTrigger className="text-left hover:text-primary hover:no-underline transition-all">
                <span className="group-hover:translate-x-2 transition-transform duration-300">Quais formas de pagamento aceitam?</span>
              </AccordionTrigger>
              <AccordionContent className="text-muted-foreground">
                Aceitamos cartões de crédito, débito, PIX e dinheiro.
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="item-3" className="border-border group">
              <AccordionTrigger className="text-left hover:text-primary hover:no-underline transition-all">
                <span className="group-hover:translate-x-2 transition-transform duration-300">Onde vocês estão localizados?</span>
              </AccordionTrigger>
              <AccordionContent className="text-muted-foreground">
                Estamos localizados no coração da cidade, na Av. Principal, 1234. Temos estacionamento próprio para clientes.
              </AccordionContent>
            </AccordionItem>
          </Accordion>
        </div>
      </section>

      {/* Footer */}
      <footer id="contato" className="bg-muted pt-24 pb-12 border-t border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-12 mb-16">
            <div className="col-span-2">
              <div className="flex items-center gap-3 mb-6">
                <Scissors className="w-8 h-8 text-primary" />
                <span className="text-2xl font-serif font-bold tracking-tighter">ELITE</span>
                <img 
                  src="https://upload.wikimedia.org/wikipedia/commons/thumb/4/45/Bandeira_do_Maranh%C3%A3o.svg/1200px-Bandeira_do_Maranh%C3%A3o.svg.png" 
                  alt="Bandeira do Maranhão" 
                  className="h-5 w-auto rounded-sm shadow-sm"
                  referrerPolicy="no-referrer"
                />
              </div>
              <p className="text-muted-foreground max-w-sm mb-8">
                Excelência em barbearia clássica e moderna. Onde o estilo encontra a tradição para criar a melhor versão de você.
              </p>
              <div className="flex gap-4">
                {[
                  { icon: Instagram, label: "Instagram" },
                  { icon: Facebook, label: "Facebook" },
                  { icon: Twitter, label: "Twitter" }
                ].map((social, i) => (
                  <motion.a 
                    key={i}
                    href="#" 
                    whileHover={{ scale: 1.1, backgroundColor: "var(--color-primary)", color: "var(--color-primary-foreground)" }}
                    whileTap={{ scale: 0.9 }}
                    className="w-12 h-12 rounded-full border border-border flex items-center justify-center transition-colors"
                  >
                    <social.icon className="w-5 h-5" />
                  </motion.a>
                ))}
              </div>
            </div>

            <div>
              <h4 className="font-serif font-bold text-lg mb-6">Contato</h4>
              <ul className="space-y-4 text-sm text-muted-foreground">
                <li className="flex items-center gap-3">
                  <MapPin className="w-4 h-4 text-primary" />
                  Av. Getúlio Vargas, 1234 - Centro
                </li>
                <li className="flex items-center gap-3">
                  <Phone className="w-4 h-4 text-primary" />
                  {CONTACT_PHONE}
                </li>
                <li className="flex items-center gap-3">
                  <Clock className="w-4 h-4 text-primary" />
                  Seg - Sáb: 09h às 20h
                </li>
              </ul>
            </div>

            <div>
              <h4 className="font-serif font-bold text-lg mb-6">Links Rápidos</h4>
              <ul className="space-y-4 text-sm text-muted-foreground">
                <li><a href="#servicos" className="hover:text-primary transition-colors">Serviços</a></li>
                <li><a href="#galeria" className="hover:text-primary transition-colors">Galeria</a></li>
                <li><a href="#sobre" className="hover:text-primary transition-colors">Sobre Nós</a></li>
                <li><a href="#" className="hover:text-primary transition-colors">Política de Privacidade</a></li>
              </ul>
            </div>
          </div>
          
          <Separator className="mb-8 opacity-50" />
          
          <div className="flex flex-col md:row justify-between items-center gap-4 text-xs text-muted-foreground">
            <p>© 2024 Barbearia Elite. Todos os direitos reservados.</p>
            <p>Desenvolvido com paixão pelo estilo.</p>
          </div>
        </div>
      </footer>

      {/* Floating CTA for Mobile */}
      <div className="fixed bottom-6 right-6 z-50 md:hidden">
        <motion.div
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ type: "spring", stiffness: 260, damping: 20 }}
        >
          <Button 
            onClick={handleBooking}
            size="icon" 
            className="w-16 h-16 rounded-full bg-primary text-primary-foreground shadow-2xl shadow-primary/40 flex items-center justify-center"
          >
            <Phone className="w-7 h-7" />
          </Button>
        </motion.div>
      </div>
    </div>
  );
}
