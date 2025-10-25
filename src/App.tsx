import React, { useState, FC, FormEvent, ChangeEvent, ReactNode } from 'react';
import {
  Wifi,
  Gauge,
  ShieldCheck,
  MessageCircle,
  Users,
  ChevronDown,
  Facebook,
  Instagram,
  Twitter,
  CheckCircle2,
  FileText, // Ícone para o formulário
  Loader2 // Ícone de loading
} from 'lucide-react';

// --- Tipagens de Props ---

type NavigationProps = {
  setCurrentPage: (page: string) => void;
  navigateToSection: (sectionId: string) => void;
};

type FeatureCardProps = {
  icon: ReactNode;
  title: string;
  description: string;
};

type PlanCardProps = {
  name: string;
  price: string;
  speed: string;
  features: string[];
  popular?: boolean;
};

type FAQItemProps = {
  question: string;
  answer: string;
  isOpen: boolean;
  onClick: () => void;
};

// --- Componentes Individuais ---

const Header: FC<NavigationProps> = ({ setCurrentPage, navigateToSection }) => {
  return (
    <header className="bg-slate-900/80 backdrop-blur-sm fixed top-0 left-0 right-0 z-50">
      <div className="container mx-auto px-6 py-4 flex justify-between items-center">
        <a href="#" onClick={(e) => { e.preventDefault(); setCurrentPage('home'); }} className="flex items-center gap-2">
          <Wifi className="text-blue-500" size={28} />
          <span className="text-white text-2xl font-bold">GraceNet</span>
        </a>
        <nav className="hidden md:flex items-center gap-8">
          <a href="#planos" onClick={(e) => { e.preventDefault(); navigateToSection('planos'); }} className="text-slate-300 hover:text-white transition-colors">Planos</a>
          <a href="#diferenciais" onClick={(e) => { e.preventDefault(); navigateToSection('diferenciais'); }} className="text-slate-300 hover:text-white transition-colors">Diferenciais</a>
          <a href="#faq" onClick={(e) => { e.preventDefault(); navigateToSection('faq'); }} className="text-slate-300 hover:text-white transition-colors">FAQ</a>
          <a href="#" onClick={(e) => { e.preventDefault(); setCurrentPage('support'); }} className="text-slate-300 hover:text-white transition-colors">Suporte</a>
        </nav>
        <a
          href="#planos"
          onClick={(e) => { e.preventDefault(); navigateToSection('planos'); }}
          className="hidden md:inline-block bg-blue-600 text-white font-semibold px-5 py-2 rounded-lg hover:bg-blue-700 transition-colors"
        >
          Contrate Agora
        </a>
      </div>
    </header>
  );
};

const Hero: FC = () => {
  return (
    <section className="bg-gradient-to-b from-slate-900 to-slate-800 text-white pt-40 pb-20">
      <div className="container mx-auto px-6 text-center">
        <h1 className="text-5xl md:text-6xl font-extrabold mb-6">A Conexão que Você Merece</h1>
        <p className="text-xl text-slate-300 mb-10 max-w-2xl mx-auto">Ultravelocidade e estabilidade para sua casa ou empresa com a fibra óptica da GraceNet.</p>
        <a
          href="#planos"
          className="bg-blue-600 text-white font-bold px-8 py-4 rounded-lg text-lg hover:bg-blue-700 transition-colors"
        >
          Conheça Nossos Planos
        </a>
      </div>
    </section>
  );
};

const FeatureCard: FC<FeatureCardProps> = ({ icon, title, description }) => {
  return (
    <div className="bg-slate-800 p-6 rounded-lg shadow-lg flex flex-col items-center text-center">
      <div className="bg-blue-600 p-4 rounded-full mb-4">
        {icon}
      </div>
      <h3 className="text-xl font-bold text-white mb-2">{title}</h3>
      <p className="text-slate-400">{description}</p>
    </div>
  );
};

const Features: FC = () => {
  const featureData = [
    {
      icon: <Gauge className="text-white" size={28} />,
      title: "Velocidade Extrema",
      description: "Planos de até 300Mb com a pura fibra óptica, garantindo a melhor performance."
    },
    {
      icon: <ShieldCheck className="text-white" size={28} />,
      title: "Conexão Segura",
      description: "Navegue com tranquilidade com nossos protocolos de segurança avançados."
    },
    {
      icon: <MessageCircle className="text-white" size={28} />,
      title: "Suporte 24/7",
      description: "Nossa equipe está sempre pronta para te ajudar, a qualquer hora do dia."
    },
    {
      icon: <Users className="text-white" size={28} />,
      title: "Planos Família",
      description: "Soluções perfeitas para múltiplos dispositivos conectados ao mesmo tempo."
    }
  ];

  return (
    <section id="diferenciais" className="bg-slate-900 py-20">
      <div className="container mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-white">Por que escolher a GraceNet?</h2>
          <p className="text-slate-400 mt-2 max-w-2xl mx-auto">Oferecemos mais do que apenas internet. Proporcionamos a melhor experiência de conexão.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {featureData.map(feature => (
            <FeatureCard key={feature.title} {...feature} />
          ))}
        </div>
      </div>
    </section>
  );
};

const PlanCard: FC<PlanCardProps> = ({ name, price, speed, features, popular }) => {
  return (
    <div className={`bg-slate-800 border ${popular ? 'border-blue-500' : 'border-slate-700'} p-8 rounded-xl shadow-lg relative flex flex-col`}>
      {popular && (
        <span className="absolute top-0 -translate-y-1/2 bg-blue-500 text-white text-xs font-bold px-4 py-1 rounded-full uppercase">Mais Popular</span>
      )}
      <h3 className="text-2xl font-bold text-white mb-2">{name}</h3>
      <p className="text-slate-400 mb-6">{speed}</p>
      <div className="mb-6">
        <span className="text-5xl font-extrabold text-white">R${price}</span>
        <span className="text-slate-400 text-lg">/mês</span>
      </div>
      <ul className="space-y-3 text-slate-300 mb-8 flex-grow">
        {features.map(feature => (
          <li key={feature} className="flex items-center gap-3">
            <CheckCircle2 size={18} className="text-green-500" />
            <span>{feature}</span>
          </li>
        ))}
      </ul>
      <a
        href="#"
        className={`w-full text-center font-bold py-3 px-6 rounded-lg transition-colors ${popular ? 'bg-blue-600 text-white hover:bg-blue-700' : 'bg-slate-700 text-slate-200 hover:bg-slate-600'}`}
      >
        Contratar Agora
      </a>
    </div>
  );
};

const Plans: FC = () => {
  const plansData = [
    {
      name: "Fibra Básico 50 Mb",
      price: "59.90",
      speed: "Ideal para navegação básica e streaming.",
      features: ["Download 50MB", "Upload 25MB", "Wifi incluído", "Suporte 24/7"]
    },
    {
      name: "Fibra Família 100Mb",
      price: "89.90",
      speed: "Perfeito para famílias com múltiplos dispositivos.",
      features: ["Download: 100 Mbps", "Upload: 50 Mbps", "WiFi 6 incluído", "Suporte 24/7", "IP fixo"],
      popular: true
    },
    {
      name: "Fibra Premium 200Mb",
      price: "129.90",
      speed: "Alta velocidade para trabalho e entretenimento.",
      features: ["Download: 200 Mbps", "Upload: 100 Mbps", "WiFi 6 incluído", "Suporte 24/7", "IP fixo", "Antivírus"]
    },
    {
      name: "Fibra Ultra 300Mb",
      price: "179.90",
      speed: "Máxima performance para empresas e gamers.",
      features: ["Download: 300 Mbps", "Upload: 150 Mbps", "WiFi 6E incluído", "Suporte 24/7", "IP fixo", "Antivírus", "Cloud backup"]
    }
  ];

  return (
    <section id="planos" className="bg-slate-800 py-20">
      <div className="container mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-white">Planos que se encaixam na sua necessidade</h2>
          <p className="text-slate-400 mt-2">Escolha a velocidade perfeita para você e sua família.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {plansData.map(plan => <PlanCard key={plan.name} {...plan} />)}
        </div>
      </div>
    </section>
  );
};

const FAQItem: FC<FAQItemProps> = ({ question, answer, isOpen, onClick }) => {
  return (
    <div className="border-b border-slate-700">
      <button
        onClick={onClick}
        className="w-full flex justify-between items-center text-left py-6"
      >
        <h4 className="text-lg font-semibold text-white">{question}</h4>
        <ChevronDown
          size={24}
          className={`text-slate-400 transition-transform duration-300 ${isOpen ? 'transform rotate-180' : ''}`}
        />
      </button>
      <div
        className={`overflow-hidden transition-all duration-300 ease-in-out ${isOpen ? 'max-h-96' : 'max-h-0'}`}
      >
        <p className="text-slate-300 pb-6 pr-6">
          {answer}
        </p>
      </div>
    </div>
  );
};

const FAQ: FC = () => {
  const [openFAQ, setOpenFAQ] = useState<number | null>(null);

  const faqData = [
    { question: "Como funciona a instalação?", answer: "Nossos técnicos especializados agendam a melhor data com você e realizam a instalação completa do equipamento, deixando tudo pronto para você usar." },
    { question: "A GraceNet tem fidelidade?", answer: "Oferecemos planos com e sem fidelidade para sua maior conveniência. Planos com fidelidade de 12 meses costumam ter descontos na mensalidade ou na taxa de instalação." },
    { question: "O que é a tecnologia de fibra óptica?", answer: "A fibra óptica é a tecnologia de transmissão de dados mais avançada, utilizando pulsos de luz para garantir uma conexão mais rápida, estável e segura, imune a interferências eletromagnéticas." },
    { question: "Posso mudar de plano a qualquer momento?", answer: "Sim! Você pode solicitar o upgrade ou downgrade do seu plano a qualquer momento através da nossa central de atendimento ou pelo aplicativo Meu GraceNet." }
  ];

  const toggleFAQ = (index: number) => {
    setOpenFAQ(openFAQ === index ? null : index);
  };

  return (
    <section id="faq" className="bg-slate-900 py-20">
      <div className="container mx-auto px-6 max-w-3xl">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-white">Perguntas Frequentes</h2>
          <p className="text-slate-400 mt-2">Tire suas dúvidas mais comuns sobre nossos serviços.</p>
        </div>
        <div className="bg-slate-800 rounded-lg shadow-lg">
          {faqData.map((faq, index) => (
            <FAQItem
              key={index}
              question={faq.question}
              answer={faq.answer}
              isOpen={openFAQ === index}
              onClick={() => toggleFAQ(index)}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

// --- NOVA PÁGINA DE SUPORTE ---

type FormData = {
  name: string;
  subscriberId: string;
  issueType: string;
  description: string;
};

const SupportPage: FC = () => {
  const [formData, setFormData] = useState<FormData>({
    name: '',
    subscriberId: '',
    issueType: 'sem-conexao',
    description: '',
  });
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsLoading(true);
    // Simula uma chamada de API
    setTimeout(() => {
      console.log('Dados do chamado:', formData);
      setIsLoading(false);
      setIsSubmitted(true);
      setFormData({ name: '', subscriberId: '', issueType: 'sem-conexao', description: '' });
    }, 1500);
  };

  if (isSubmitted) {
    return (
      <section className="bg-slate-900 text-white pt-32 pb-20">
        <div className="container mx-auto px-6 max-w-2xl text-center">
          <CheckCircle2 size={64} className="text-green-500 mx-auto mb-6" />
          <h1 className="text-4xl font-bold mb-4">Chamado Aberto!</h1>
          <p className="text-lg text-slate-300 mb-8">
            Seu chamado foi registrado com sucesso. Nossa equipe técnica entrará em contato em breve.
          </p>
          <button
            onClick={() => setIsSubmitted(false)}
            className="bg-blue-600 text-white font-bold px-8 py-3 rounded-lg hover:bg-blue-700 transition-colors"
          >
            Abrir Novo Chamado
          </button>
        </div>
      </section>
    );
  }

  return (
    <section className="bg-slate-900 text-white pt-32 pb-20">
      <div className="container mx-auto px-6 max-w-3xl">
        <div className="text-center mb-12">
          <FileText size={48} className="text-blue-500 mx-auto mb-4" />
          <h1 className="text-4xl md:text-5xl font-extrabold mb-4">Portal de Suporte</h1>
          <p className="text-lg text-slate-300">
            Enfrentando problemas? Abra um chamado e nossa equipe resolverá o mais rápido possível.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="bg-slate-800 border border-slate-700 p-8 rounded-xl shadow-2xl space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label htmlFor="name" className="block text-sm font-medium text-slate-300 mb-2">Nome Completo</label>
              <input
                type="text"
                name="name"
                id="name"
                value={formData.name}
                onChange={handleChange}
                className="w-full bg-slate-700 border border-slate-600 rounded-lg p-3 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition"
                required
              />
            </div>
            <div>
              <label htmlFor="subscriberId" className="block text-sm font-medium text-slate-300 mb-2">CPF ou ID de Assinante</label>
              <input
                type="text"
                name="subscriberId"
                id="subscriberId"
                value={formData.subscriberId}
                onChange={handleChange}
                className="w-full bg-slate-700 border border-slate-600 rounded-lg p-3 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition"
                required
              />
            </div>
          </div>
          <div>
            <label htmlFor="issueType" className="block text-sm font-medium text-slate-300 mb-2">Tipo de Problema</label>
            <select
              name="issueType"
              id="issueType"
              value={formData.issueType}
              onChange={handleChange}
              className="w-full bg-slate-700 border border-slate-600 rounded-lg p-3 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition"
            >
              <option value="sem-conexao">Sem Conexão</option>
              <option value="internet-lenta">Internet Lenta ou Oscilando</option>
              <option value="problema-wifi">Problema no Wi-Fi</option>
              <option value="financeiro">Financeiro / Fatura</option>
              <option value="outros">Outros</option>
            </select>
          </div>
          <div>
            <label htmlFor="description" className="block text-sm font-medium text-slate-300 mb-2">Descreva o Problema</label>
            <textarea
              name="description"
              id="description"
              rows={5}
              value={formData.description}
              onChange={handleChange}
              className="w-full bg-slate-700 border border-slate-600 rounded-lg p-3 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition"
              placeholder="Descreva com o máximo de detalhes o que está acontecendo..."
              required
            ></textarea>
          </div>
          <div>
            <button
              type="submit"
              disabled={isLoading}
              className="w-full flex justify-center items-center gap-3 bg-blue-600 text-white font-bold py-3 px-6 rounded-lg hover:bg-blue-700 transition-colors disabled:bg-slate-600"
            >
              {isLoading ? (
                <>
                  <Loader2 size={20} className="animate-spin" />
                  Enviando...
                </>
              ) : (
                'Abrir Chamado'
              )}
            </button>
          </div>
        </form>
      </div>
    </section>
  );
};


const Footer: FC<NavigationProps> = ({ setCurrentPage, navigateToSection }) => {
  return (
    <footer className="bg-slate-900 border-t border-slate-800 text-slate-400">
      <div className="container mx-auto px-6 py-12 grid grid-cols-1 md:grid-cols-4 gap-8">
        <div>
          <a href="#" onClick={(e) => { e.preventDefault(); setCurrentPage('home'); }} className="flex items-center gap-2 mb-4">
            <Wifi className="text-blue-500" size={24} />
            <span className="text-white text-xl font-bold">GraceNet</span>
          </a>
          <p className="mb-4">Conectando você ao que importa.</p>
          <div className="flex gap-4">
            <a href="#" className="hover:text-white"><Facebook size={20} /></a>
            <a href="#" className="hover:text-white"><Instagram size={20} /></a>
            <a href="#" className="hover:text-white"><Twitter size={20} /></a>
          </div>
        </div>
        <div>
          <h4 className="font-semibold text-white mb-4">Navegação</h4>
          <ul className="space-y-2">
            <li><a href="#planos" onClick={(e) => { e.preventDefault(); navigateToSection('planos'); }} className="hover:text-white transition-colors">Planos</a></li>
            <li><a href="#diferenciais" onClick={(e) => { e.preventDefault(); navigateToSection('diferenciais'); }} className="hover:text-white transition-colors">Diferenciais</a></li>
            <li><a href="#faq" onClick={(e) => { e.preventDefault(); navigateToSection('faq'); }} className="hover:text-white transition-colors">FAQ</a></li>
            <li><a href="#" onClick={(e) => { e.preventDefault(); setCurrentPage('support'); }} className="hover:text-white transition-colors">Suporte</a></li>
          </ul>
        </div>
        <div>
          <h4 className="font-semibold text-white mb-4">Contato</h4>
          <ul className="space-y-2">
            <li><a href="mailto:contato@grace.net" className="hover:text-white transition-colors">contato@grace.net</a></li>
            <li><a href="tel:08001234567" className="hover:text-white transition-colors">0800 123 4567</a></li>
          </ul>
        </div>
        <div>
          <h4 className="font-semibold text-white mb-4">Legal</h4>
          <ul className="space-y-2">
            <li><a href="#" className="hover:text-white transition-colors">Termos de Serviço</a></li>
            <li><a href="#" className="hover:text-white transition-colors">Política de Privacidade</a></li>
          </ul>
        </div>
      </div>
      <div className="bg-slate-950/50 py-4">
        <div className="container mx-auto px-6 text-center text-sm">
          © {new Date().getFullYear()} GraceNet. Todos os direitos reservados.
        </div>
      </div>
    </footer>
  );
};

// --- Componente Principal da Aplicação ---

function App() {
  const [currentPage, setCurrentPage] = useState('home');

  const navigateToSection = (sectionId: string) => {
    setCurrentPage('home');
    // Usamos um pequeno timeout para garantir que a página 'home' renderize
    // antes de tentarmos rolar para a seção.
    setTimeout(() => {
      document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
    }, 100);
  };

  const renderPage = () => {
    switch (currentPage) {
      case 'support':
        return <SupportPage />;
      case 'home':
      default:
        return (
          <main>
            <Hero />
            <Features />
            <Plans />
            <FAQ />
          </main>
        );
    }
  };

  return (
    <div className="bg-slate-900 min-h-screen flex flex-col">
      <Header setCurrentPage={setCurrentPage} navigateToSection={navigateToSection} />
      <div className="flex-grow">
        {renderPage()}
      </div>
      <Footer setCurrentPage={setCurrentPage} navigateToSection={navigateToSection} />
    </div>
  );
}

export default App;

