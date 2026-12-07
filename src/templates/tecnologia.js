import { baseFooter, baseLabels, unsplash } from "./base.js";

export default {
  id: "tecnologia",
  name: "Empresa de tecnologia",
  category: "Tecnologia",
  config: {
    name: { first: "Nuvem", last: "Labs" },
    username: "nuvemlabs",
    photo: {
      src: unsplash("1522071820081-009f0129c71c"),
      alt: "Equipe trabalhando com notebooks em uma mesa de escritório",
      focal: "50% 45%",
    },
    bio: "Criamos sistemas web, apps e integrações para empresas que cansaram de planilha. Do protótipo ao produto no ar.",
    niche: "Software sob medida · SaaS",
    location: "Florianópolis",
    accent: "#4F7CFF",
    theme: "dark",
    style: "tech",
    availability: { open: true, label: "Agenda aberta para novos projetos" },
    socials: [
      { platform: "website", label: "Site", handle: "nuvemlabs.com.br", url: "https://example.com" },
      { platform: "instagram", handle: "@nuvemlabs", url: "https://instagram.com/nuvemlabs" },
      { platform: "youtube", label: "Demos", handle: "@nuvemlabs", url: "https://youtube.com/@nuvemlabs" },
    ],
    featured: {
      title: "Painel de vendas em tempo real",
      platform: "website",
      url: "https://example.com",
      kind: "project",
      image: { src: unsplash("1551288049-bebda4e38f71"), alt: "Tela de painel com gráficos de vendas", focal: "50% 50%" },
    },
    whatsapp: {
      number: "5548900000000",
      display: "+55 48 90000-0000",
      message: "Olá, Nuvem Labs! Vim pelo cartão e quero conversar sobre um projeto.",
    },
    email: { address: "contato@example.com", subject: "Novo projeto" },
    partnership: {
      title: "Tem um projeto em mente?",
      text: "Conte o problema que quer resolver. Em dois dias úteis você recebe escopo, prazo e valor.",
      formats: ["Sistemas web", "Apps", "Integrações e APIs", "Automação"],
    },
    now: {
      title: "Como trabalhamos",
      text: "Descoberta, protótipo em duas semanas e entregas quinzenais. Você acompanha cada versão.",
      interests: ["Next.js", "Node", "Cloud", "IA aplicada"],
    },
    brands: [],
    website: { label: "nuvemlabs.com.br", url: "https://example.com" },
    footer: baseFooter,
    seo: {
      title: "Nuvem Labs | Software sob medida",
      description: "Sistemas web, apps e integrações para empresas. Escopo e valor em dois dias úteis.",
      locale: "pt_BR",
    },
    labels: { ...baseLabels, featured: "Case em destaque", now: "Como trabalhamos", brands: "Clientes" },
  },
};
