import React, { useState, useRef } from 'react';
import { motion, AnimatePresence, useScroll, useTransform, useSpring } from 'motion/react';
import { 
  Leaf, 
  Calendar, 
  User, 
  Clock, 
  ChevronRight, 
  ChevronLeft, 
  CheckCircle2, 
  Instagram, 
  Facebook, 
  Mail, 
  Phone,
  MapPin,
  ArrowRight,
  Utensils,
  Brain,
  Zap,
  Plus,
  Minus,
  Star,
  Quote,
  Target,
  Heart,
  Activity,
  ChevronDown,
  Menu,
  X
} from 'lucide-react';

// --- Components ---

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  React.useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'O Método', href: '#metodo' },
    { name: 'Sobre', href: '#sobre' },
    { name: 'Serviços', href: '#servicos' },
  ];

  return (
    <motion.nav 
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        isScrolled || isMenuOpen ? 'bg-white shadow-md py-4' : 'bg-transparent py-6'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        <div 
          className="flex items-center gap-2 cursor-pointer"
          onClick={() => {
            window.scrollTo({ top: 0, behavior: 'smooth' });
            setIsMenuOpen(false);
          }}
        >
          <img 
            src="https://i.imgur.com/zNtwUvL.png" 
            alt="Monalisa Barroso Logo" 
            className="h-12 w-auto object-contain"
            referrerPolicy="no-referrer"
          />
        </div>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-8 text-sm font-medium text-brand-primary">
          {navLinks.map((link) => (
            <a key={link.name} href={link.href} className="hover:text-brand-accent transition-colors">
              {link.name}
            </a>
          ))}
          <motion.a 
            href="#contato" 
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="px-6 py-3 bg-brand-primary text-white rounded-full hover:bg-brand-accent transition-all"
          >
            Agendar Consulta
          </motion.a>
        </div>

        {/* Mobile Menu Toggle */}
        <button 
          className="md:hidden p-2 text-brand-primary"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
        >
          {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-white border-t border-brand-muted overflow-hidden"
          >
            <div className="flex flex-col p-6 gap-6">
              {navLinks.map((link) => (
                <a 
                  key={link.name} 
                  href={link.href} 
                  className="text-lg font-medium text-brand-primary hover:text-brand-accent transition-colors"
                  onClick={() => setIsMenuOpen(false)}
                >
                  {link.name}
                </a>
              ))}
              <a 
                href="#contato" 
                className="w-full py-4 bg-brand-primary text-white rounded-full text-center font-bold hover:bg-brand-accent transition-all"
                onClick={() => setIsMenuOpen(false)}
              >
                Agendar Consulta
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
};

const Hero = () => {
  const { scrollY } = useScroll();
  const y1 = useTransform(scrollY, [0, 500], [0, 200]);
  const y2 = useTransform(scrollY, [0, 500], [0, -150]);
  const opacity = useTransform(scrollY, [0, 300], [1, 0]);

  return (
    <section className="relative pt-32 pb-20 overflow-hidden min-h-screen flex items-center">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&q=80&w=2000" 
          alt="Background" 
          className="w-full h-full object-cover"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-brand-secondary/90 backdrop-blur-[2px]" />
      </div>

      <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-16 items-center relative z-10">
        <motion.div 
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          <div className="flex items-center gap-3 mb-6">
            <span className="px-3 py-1 bg-brand-accent/10 text-brand-accent text-xs font-bold rounded-full uppercase tracking-widest">
              Nutrição de Alta Performance
            </span>
          </div>
          <h1 className="text-6xl md:text-7xl font-serif leading-tight mb-8">
            Reconquiste sua <br />
            <span className="italic text-brand-primary">melhor versão</span> <br />
            com ciência e empatia.
          </h1>
          <p className="text-xl text-brand-primary/70 mb-10 max-w-lg leading-relaxed">
            Um acompanhamento nutricional exclusivo, focado em resultados reais e na sua individualidade biológica.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center">
            <motion.a 
              href="#contato"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-10 py-5 bg-brand-primary text-white rounded-full font-bold flex items-center gap-2 hover:bg-brand-accent transition-all shadow-lg"
            >
              Agendar minha consulta <ArrowRight className="w-5 h-5" />
            </motion.a>
            <div className="flex items-center gap-2 text-sm text-brand-primary/60">
              <div className="flex -space-x-2">
                {[1, 2, 3].map((i) => (
                  <div key={i} className="w-8 h-8 rounded-full border-2 border-brand-secondary overflow-hidden bg-brand-muted">
                    <img src={`https://i.pravatar.cc/100?img=${i + 10}`} alt="Paciente" />
                  </div>
                ))}
              </div>
              <span>Vidas transformadas</span>
            </div>
          </div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1 }}
          className="relative"
        >
          <div className="relative z-10 rounded-[60px] overflow-hidden shadow-2xl aspect-[4/5]">
            <img 
              src="https://i.imgur.com/q7km3cd.png" 
              alt="Monalisa Barroso" 
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
          </div>
          
          {/* Decorative shapes */}
          <motion.div 
            style={{ y: y1 }}
            className="absolute -top-10 -right-10 w-40 h-40 bg-brand-accent/10 rounded-full blur-3xl -z-10"
          />
          <motion.div 
            style={{ y: y2 }}
            className="absolute -bottom-10 -left-10 w-64 h-64 bg-brand-primary/10 rounded-full blur-3xl -z-10"
          />
          
          {/* Floating badge */}
          <motion.div 
            animate={{ y: [0, -20, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            className="absolute -right-6 bottom-20 z-20 bg-white p-6 rounded-3xl shadow-xl border border-brand-muted hidden md:block"
          >
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-brand-accent/10 rounded-xl flex items-center justify-center text-brand-accent">
                <Leaf className="w-6 h-6" />
              </div>
              <div>
                <p className="text-xs font-bold text-brand-primary/40 uppercase tracking-widest">Método</p>
                <p className="text-lg font-serif font-bold text-brand-primary">Nutrição Inteligente</p>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

const MethodSection = () => {
  const features = [
    {
      icon: <Brain className="w-8 h-8" />,
      title: "Consciência Alimentar",
      desc: "Entenda o que seu corpo precisa, sem restrições severas ou dietas da moda."
    },
    {
      icon: <Clock className="w-8 h-8" />,
      title: "Adaptação à Rotina",
      desc: "Planos alimentares que se encaixam na sua agenda, não o contrário."
    },
    {
      icon: <Zap className="w-8 h-8" />,
      title: "Resultados Sustentáveis",
      desc: "Foco na longevidade e na manutenção do corpo que você sempre quis."
    }
  ];

  return (
    <section id="metodo" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-20">
          <span className="text-brand-accent font-bold uppercase tracking-widest text-xs mb-4 block">Nosso Método</span>
          <h2 className="text-4xl md:text-5xl font-serif">Nutrição Inteligente</h2>
        </div>
        <div className="grid md:grid-cols-3 gap-12">
          {features.map((f, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.2 }}
              className="text-center p-8 rounded-3xl bg-brand-secondary border border-brand-muted hover:shadow-xl transition-all"
            >
              <div className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center text-brand-primary shadow-sm mx-auto mb-6">
                {f.icon}
              </div>
              <h3 className="text-2xl mb-4 font-serif">{f.title}</h3>
              <p className="text-brand-primary/60 leading-relaxed">{f.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};


const ImageCarousel = ({ images }: { images: string[] }) => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const next = () => setCurrentIndex((prev) => (prev + 1) % images.length);
  const prev = () => setCurrentIndex((prev) => (prev - 1 + images.length) % images.length);

  React.useEffect(() => {
    const timer = setInterval(next, 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="relative group rounded-[40px] overflow-hidden shadow-xl aspect-video md:aspect-square">
      <AnimatePresence mode="wait">
        <motion.img
          key={currentIndex}
          src={images[currentIndex]}
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -50 }}
          transition={{ duration: 0.5 }}
          className="w-full h-full object-cover"
          referrerPolicy="no-referrer"
        />
      </AnimatePresence>
      
      <div className="absolute inset-0 bg-black/10 group-hover:bg-black/20 transition-colors pointer-events-none" />

      <button 
        onClick={(e) => { e.stopPropagation(); prev(); }}
        className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/80 backdrop-blur-sm flex items-center justify-center text-brand-primary opacity-0 group-hover:opacity-100 transition-opacity hover:bg-white"
      >
        <ChevronLeft className="w-6 h-6" />
      </button>

      <button 
        onClick={(e) => { e.stopPropagation(); next(); }}
        className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/80 backdrop-blur-sm flex items-center justify-center text-brand-primary opacity-0 group-hover:opacity-100 transition-opacity hover:bg-white"
      >
        <ChevronRight className="w-6 h-6" />
      </button>

      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-2">
        {images.map((_, i) => (
          <button
            key={i}
            onClick={() => setCurrentIndex(i)}
            className={`w-2 h-2 rounded-full transition-all ${
              i === currentIndex ? 'bg-brand-accent w-6' : 'bg-white/50'
            }`}
          />
        ))}
      </div>
    </div>
  );
};

const AboutSection = () => {
  const clinicImages = [
    "https://i.imgur.com/LppvgZ8.png",
    "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&q=80&w=1000"
  ];

  return (
    <section id="sobre" className="py-24 bg-brand-secondary overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center mb-24">
          <div className="relative">
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="relative z-10"
            >
              <ImageCarousel images={clinicImages} />
            </motion.div>
            <div className="absolute -top-6 -left-6 w-32 h-32 bg-brand-accent/10 rounded-full blur-2xl -z-10" />
            <div className="absolute -bottom-6 -right-6 w-48 h-48 bg-brand-primary/10 rounded-full blur-2xl -z-10" />
          </div>
          
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <span className="text-brand-accent font-bold uppercase tracking-widest text-xs mb-4 block">Nossa Clínica</span>
            <h2 className="text-4xl md:text-5xl mb-6 font-serif">Onde a ciência encontra o bem-estar.</h2>
            <p className="text-lg text-brand-primary/60 mb-8 leading-relaxed">
              A Clínica Monalisa Barroso nasceu do desejo de humanizar a nutrição. Acreditamos que comer bem não deve ser um fardo, mas sim uma ferramenta de liberdade e autoestima.
            </p>
            <div className="space-y-4">
              {[
                "Atendimento humanizado e individualizado",
                "Base científica sólida e atualizada",
                "Foco em resultados sustentáveis",
                "Ambiente acolhedor e exclusivo"
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-3">
                  <CheckCircle2 className="w-5 h-5 text-brand-accent" />
                  <span className="text-brand-primary/80 font-medium">{item}</span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

const InteractiveQuiz = () => {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<string[]>([]);

  const questions = [
    {
      q: "Qual seu principal objetivo hoje?",
      options: ["Perda de peso", "Ganho de massa", "Mais energia", "Saúde digestiva"]
    },
    {
      q: "Como é sua rotina diária?",
      options: ["Muito agitada", "Moderada", "Sedentária", "Atleta"]
    },
    {
      q: "Qual seu maior desafio na alimentação?",
      options: ["Falta de tempo", "Vontade de doces", "Não sei cozinhar", "Finais de semana"]
    }
  ];

  const handleNext = (option: string) => {
    setAnswers([...answers, option]);
    setStep(step + 1);
  };

  return (
    <section className="py-24 bg-brand-primary text-white overflow-hidden relative">
      <div className="max-w-4xl mx-auto px-6 relative z-10">
        <div className="text-center mb-12">
          <span className="text-brand-accent font-bold uppercase tracking-widest text-xs mb-4 block">Quiz Rápido</span>
          <h2 className="text-4xl md:text-5xl mb-4 font-serif">Descubra seu perfil nutricional</h2>
          <p className="text-brand-secondary/70">Responda 3 perguntas e receba uma pré-análise personalizada.</p>
        </div>

        <div className="bg-white/5 backdrop-blur-md rounded-3xl p-8 md:p-12 border border-white/10">
          <AnimatePresence mode="wait">
            {step < questions.length ? (
              <motion.div 
                key={step}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-8"
              >
                <div className="flex justify-between items-center text-sm">
                  <span className="opacity-60">Pergunta {step + 1} de {questions.length}</span>
                  <div className="flex gap-1">
                    {questions.map((_, i) => (
                      <div key={i} className={`h-1 w-8 rounded-full ${i <= step ? 'bg-brand-accent' : 'bg-white/20'}`} />
                    ))}
                  </div>
                </div>
                
                <h3 className="text-2xl md:text-3xl font-serif">{questions[step].q}</h3>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {questions[step].options.map((opt, i) => (
                    <button 
                      key={i}
                      onClick={() => handleNext(opt)}
                      className="p-5 text-left rounded-2xl bg-white/5 border border-white/10 hover:bg-white/10 transition-all"
                    >
                      {opt}
                    </button>
                  ))}
                </div>
              </motion.div>
            ) : (
              <motion.div 
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="text-center py-8"
              >
                <CheckCircle2 className="w-16 h-16 mx-auto mb-6 text-brand-accent" />
                <h3 className="text-3xl mb-4 font-serif">Análise Concluída!</h3>
                <p className="text-brand-secondary/70 mb-8">
                  Com base nas suas respostas, identificamos que você se beneficiaria de um plano focado em metabolismo e rotina.
                </p>
                <button className="px-10 py-5 bg-white text-brand-primary rounded-full font-bold hover:bg-brand-accent hover:text-white transition-all">
                  Receber resultado no WhatsApp
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
};

const Services = () => {
  const services = [
    {
      title: "Emagrecimento",
      desc: "Protocolos personalizados para perda de gordura com preservação de massa muscular.",
      icon: <Target className="w-8 h-8" />
    },
    {
      title: "Hipertrofia",
      desc: "Estratégias nutricionais focadas no ganho de força e volume muscular.",
      icon: <Zap className="w-8 h-8" />
    },
    {
      title: "Saúde da Mulher",
      desc: "Acompanhamento especializado para equilíbrio hormonal e bem-estar feminino.",
      icon: <Heart className="w-8 h-8" />
    },
    {
      title: "Performance",
      desc: "Otimização da dieta para atletas e praticantes de atividade física intensa.",
      icon: <Activity className="w-8 h-8" />
    }
  ];

  return (
    <section id="servicos" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <span className="text-brand-accent font-bold uppercase tracking-widest text-xs mb-4 block">Especialidades</span>
          <h2 className="text-4xl md:text-5xl mb-6 font-serif">Como posso te ajudar</h2>
          <p className="max-w-2xl mx-auto text-brand-primary/60">Soluções completas para cada fase da sua jornada de transformação.</p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="p-8 rounded-3xl bg-brand-secondary border border-brand-muted hover:border-brand-accent transition-all group"
            >
              <div className="w-16 h-16 rounded-2xl bg-white flex items-center justify-center mb-6 text-brand-accent shadow-sm group-hover:bg-brand-accent group-hover:text-white transition-all">
                {service.icon}
              </div>
              <h3 className="text-xl font-bold mb-4">{service.title}</h3>
              <p className="text-brand-primary/60 text-sm leading-relaxed">{service.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};


const Footer = () => (
  <footer className="bg-brand-primary text-white py-24 relative overflow-hidden">
    <motion.div 
      animate={{ 
        scale: [1, 1.1, 1],
        opacity: [0.05, 0.1, 0.05]
      }}
      transition={{ duration: 10, repeat: Infinity }}
      className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_30%_30%,#7E1E4E_0%,transparent_70%)] pointer-events-none"
    />
    
    <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-4 gap-16 relative z-10">
      <div className="col-span-2">
        <motion.div 
          whileHover={{ scale: 1.02 }}
          className="flex items-center gap-3 mb-10 cursor-pointer"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        >
          <img 
            src="https://i.imgur.com/zNtwUvL.png" 
            alt="Monalisa Barroso Logo" 
            className="h-16 w-auto object-contain brightness-0 invert"
            referrerPolicy="no-referrer"
          />
        </motion.div>
        <p className="text-brand-secondary/70 max-w-sm mb-10 text-lg leading-relaxed font-light">
          Transformando vidas através da nutrição inteligente e personalizada. 
          Sua saúde é o nosso maior compromisso.
        </p>
        <div className="flex gap-5">
          {[
            { Icon: Instagram, href: "https://www.instagram.com/monalisabarroso_nutri?utm_source=ig_web_button_share_sheet&igsh=ZDNlZDc0MzIxNw==" },
            { Icon: Facebook, href: "#" },
            { Icon: Mail, href: "mailto:contato@monalisabarroso.com.br" }
          ].map(({ Icon, href }, i) => (
            <motion.a 
              key={i}
              href={href}
              target={href.startsWith("http") ? "_blank" : undefined}
              rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
              whileHover={{ y: -5, backgroundColor: "#7E1E4E", color: "#fff" }}
              className="w-12 h-12 rounded-2xl bg-white/5 flex items-center justify-center transition-all text-brand-secondary/50"
            >
              <Icon className="w-6 h-6" />
            </motion.a>
          ))}
        </div>
      </div>
      
      <div>
        <h4 className="text-xl font-serif mb-8 text-brand-accent italic">Explorar</h4>
        <ul className="space-y-5 text-brand-secondary/60 font-light">
          {['Início', 'O Método', 'Sobre', 'Serviços', 'Blog'].map((item) => (
            <li key={item}>
              <a href="#" className="hover:text-white transition-colors flex items-center gap-2 group">
                <span className="w-0 h-px bg-brand-accent transition-all group-hover:w-4" />
                {item}
              </a>
            </li>
          ))}
        </ul>
      </div>
      
      <div>
        <h4 className="text-xl font-serif mb-8 text-brand-accent italic">Contato</h4>
        <ul className="space-y-6 text-brand-secondary/60 font-light">
          <li className="flex items-center gap-4 group cursor-pointer">
            <a href="https://wa.me/559193837569" target="_blank" rel="noopener noreferrer" className="flex items-center gap-4">
              <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center group-hover:bg-brand-accent transition-colors">
                <Phone className="w-5 h-5 text-brand-accent group-hover:text-white" />
              </div>
              <span>(91) 9383-7569</span>
            </a>
          </li>
          <li className="flex items-center gap-4 group cursor-pointer">
            <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center group-hover:bg-brand-accent transition-colors">
              <Mail className="w-5 h-5 text-brand-accent group-hover:text-white" />
            </div>
            <span>contato@monalisabarroso.com</span>
          </li>
          <li className="flex items-start gap-4 group">
            <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center">
              <Calendar className="w-5 h-5 text-brand-accent" />
            </div>
            <span className="pt-2">Seg - Sex: 08:00 - 19:00</span>
          </li>
        </ul>
      </div>
    </div>
    
    <div className="max-w-7xl mx-auto px-6 pt-16 mt-24 border-t border-white/5 text-center text-brand-secondary/30 text-sm font-light tracking-widest uppercase">
      <p>&copy; 2024 Clínica Monalisa Barroso. Todos os direitos reservados.</p>
    </div>
  </footer>
);

const LocationSection = () => (
  <section className="py-24 bg-brand-muted">
    <div className="max-w-7xl mx-auto px-6">
      <div className="grid lg:grid-cols-2 gap-16 items-center">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
        >
          <span className="text-brand-accent font-bold uppercase tracking-[0.2em] text-sm mb-6 block">Localização</span>
          <h2 className="text-5xl md:text-6xl mb-8 font-serif">Venha nos <span className="italic">visitar</span></h2>
          <p className="text-xl text-brand-primary/60 font-light mb-10 leading-relaxed">
            Nossa clínica está estrategicamente localizada para oferecer o máximo de conforto e privacidade durante sua jornada de transformação.
          </p>
          
          <div className="space-y-8">
            <div className="flex items-start gap-6">
              <div className="w-12 h-12 rounded-2xl bg-brand-primary/10 flex items-center justify-center shrink-0">
                <MapPin className="w-6 h-6 text-brand-primary" />
              </div>
              <div>
                <h4 className="text-xl font-bold text-brand-primary mb-1">Endereço</h4>
                <p className="text-brand-primary/60 font-light">Av. Três Corações, 200 - Providência<br />Ananindeua - PA, 67110-000</p>
              </div>
            </div>
            
            <div className="flex items-start gap-6">
              <div className="w-12 h-12 rounded-2xl bg-brand-primary/10 flex items-center justify-center shrink-0">
                <Clock className="w-6 h-6 text-brand-primary" />
              </div>
              <div>
                <h4 className="text-xl font-bold text-brand-primary mb-1">Horário de Atendimento</h4>
                <p className="text-brand-primary/60 font-light">Segunda a Sexta: 08:00 - 20:00<br />Sábado: 09:00 - 13:00</p>
              </div>
            </div>
          </div>
        </motion.div>
        
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="h-[500px] rounded-[48px] overflow-hidden shadow-2xl border-8 border-white"
        >
          <iframe 
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3988.5834!2d-48.40!3d-1.37!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x92a433!2sAv.%20Tr%C3%AAs%20Cora%C3%A7%C3%B5es%2C%20200%20-%20Provid%C3%AAncia%2C%20Ananindeua%20-%20PA%2C%2067110-000!5e0!3m2!1spt-BR!2sbr!4v1711221862000!5m2!1spt-BR!2sbr" 
            width="100%" 
            height="100%" 
            style={{ border: 0 }} 
            allowFullScreen 
            loading="lazy" 
            referrerPolicy="no-referrer-when-downgrade"
            title="Localização da Clínica Monalisa Barroso"
          ></iframe>
        </motion.div>
      </div>
    </div>
  </section>
);

const TestimonialsSection = () => {
  const testimonials = [
    {
      name: "Ana Paula",
      role: "Empresária",
      text: "O método da Monalisa mudou minha relação com a comida. Perdi 12kg sem passar fome e hoje tenho muito mais energia.",
      image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&q=80&w=200"
    },
    {
      name: "Ricardo Silva",
      role: "Advogado",
      text: "Sempre tive dificuldade em ganhar massa. Com o plano personalizado, consegui resultados que nunca imaginei em 6 meses.",
      image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=200"
    },
    {
      name: "Juliana Costa",
      role: "Médica",
      text: "Como profissional da saúde, prezo pela ciência. A Monalisa entrega exatamente isso com um toque humano essencial.",
      image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=200"
    }
  ];

  return (
    <section id="depoimentos" className="py-24 bg-brand-secondary">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <span className="text-brand-accent font-bold uppercase tracking-widest text-xs mb-4 block">Resultados Reais</span>
          <h2 className="text-4xl md:text-5xl mb-6 font-serif">Histórias de Transformação</h2>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((t, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="bg-white p-8 rounded-3xl shadow-sm border border-brand-muted relative"
            >
              <Quote className="absolute top-6 right-8 w-10 h-10 text-brand-accent/10" />
              <div className="flex items-center gap-4 mb-6">
                <img src={t.image} alt={t.name} className="w-12 h-12 rounded-full object-cover" referrerPolicy="no-referrer" />
                <div>
                  <h4 className="font-bold text-brand-primary">{t.name}</h4>
                  <p className="text-xs text-brand-primary/40 uppercase tracking-widest">{t.role}</p>
                </div>
              </div>
              <p className="text-brand-primary/70 italic leading-relaxed">"{t.text}"</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const FAQSection = () => {
  const faqs = [
    {
      q: "Como funciona a primeira consulta?",
      a: "Realizamos uma avaliação completa do seu histórico, exames, rotina e objetivos para traçar o melhor caminho."
    },
    {
      q: "Preciso cortar tudo o que gosto?",
      a: "Não! O método Nutrição Inteligente foca no equilíbrio. Vamos adaptar sua dieta ao seu estilo de vida."
    },
    {
      q: "Qual o tempo médio para ver resultados?",
      a: "Os primeiros sinais de melhora na energia e digestão surgem em 15 dias. Resultados estéticos variam conforme o plano."
    },
    {
      q: "Vocês atendem online?",
      a: "Sim, oferecemos consultas presenciais e por telemedicina com a mesma qualidade de acompanhamento."
    }
  ];

  return (
    <section className="py-24 bg-white">
      <div className="max-w-3xl mx-auto px-6">
        <div className="text-center mb-16">
          <span className="text-brand-accent font-bold uppercase tracking-widest text-xs mb-4 block">Dúvidas</span>
          <h2 className="text-4xl md:text-5xl mb-6 font-serif">Perguntas Frequentes</h2>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, i) => (
            <motion.details
              key={i}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="group bg-brand-secondary rounded-2xl border border-brand-muted overflow-hidden"
            >
              <summary className="flex items-center justify-between p-6 cursor-pointer list-none font-bold text-brand-primary">
                {faq.q}
                <ChevronDown className="w-5 h-5 text-brand-accent group-open:rotate-180 transition-transform" />
              </summary>
              <div className="px-6 pb-6 text-brand-primary/60 leading-relaxed">
                {faq.a}
              </div>
            </motion.details>
          ))}
        </div>
      </div>
    </section>
  );
};

export default function LandingPage() {
  return (
    <div className="min-h-screen selection:bg-brand-primary selection:text-white scroll-smooth">
      <Navbar />
      <Hero />
      <MethodSection />
      <AboutSection />
      <InteractiveQuiz />
      <Services />
      <TestimonialsSection />
      <FAQSection />
      <LocationSection />
      
      {/* Final CTA */}
      <section id="contato" className="py-24 bg-brand-primary text-white relative overflow-hidden">
        <div className="max-w-4xl mx-auto px-6 text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-6xl mb-8 font-serif">Pronta para sua melhor versão?</h2>
            <p className="text-brand-secondary/70 mb-12 max-w-2xl mx-auto">
              O primeiro passo para o corpo e a saúde que você sempre sonhou é uma decisão. Agende sua consulta agora.
            </p>
            <a 
              href="https://wa.me/559193837569" 
              target="_blank" 
              rel="noopener noreferrer"
              className="inline-block px-12 py-6 bg-white text-brand-primary rounded-full font-bold hover:bg-brand-accent hover:text-white transition-all shadow-xl"
            >
              Agendar Agora via WhatsApp
            </a>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
