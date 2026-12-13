export interface FaqItem {
  q: string;
  a: string;
}

export const HOME_FAQ: FaqItem[] = [
  {
    q: "O que é o MetaPlayer e para que serve o código 98653?",
    a: "O MetaPlayer é uma plataforma completa de streaming com mais de 35.000 canais ao vivo, filmes, séries e esportes em 4K, Full HD, HD e SD. O código oficial 98653 identifica o servidor dedicado da nossa rede para ativação rápida em aplicativos compatíveis e no atendimento pelo WhatsApp.",
  },
  {
    q: "O MetaPlayer trava durante jogos de futebol ou horários de pico?",
    a: "Não. Nossa infraestrutura opera com compressão H265 (HEVC), balanceamento de carga e rotas CDN no Brasil, garantindo estabilidade contínua mesmo em clássicos do Brasileirão, finais da Champions League, UFC e Fórmula 1.",
  },
  {
    q: "Em quais aparelhos e protocolos o MetaPlayer funciona?",
    a: "Funciona em Smart TVs (Samsung Tizen, LG webOS, Android TV, Google TV e Roku), TV Box, Amazon Fire TV Stick, celulares Android e iPhone, computadores Windows/Mac e receptores MAG. Suporta listas M3U, MAG, HLS, MPEGTS e RTMP.",
  },
  {
    q: "Como faço para solicitar o teste grátis do MetaPlayer?",
    a: "Basta clicar em qualquer botão de Teste Grátis aqui no site para falar com nossa equipe no WhatsApp (+55 62 98265-8713). Você recebe os dados e o código de ativação 98653 em poucos minutos para testar todo o catálogo sem compromisso.",
  },
  {
    q: "Quais são os planos e formas de pagamento disponíveis?",
    a: "Oferecemos quatro planos transparentes com o mesmo catálogo completo: Mensal (R$35), Trimestral (R$90), Semestral (R$170) e Anual (R$280). O pagamento pode ser feito via Pix, cartão ou boleto diretamente pelo link oficial de assinatura.",
  },
  {
    q: "Como funciona o suporte após a assinatura?",
    a: "Nosso suporte humano funciona todos os dias pelo WhatsApp, auxiliando desde a instalação do player na sua Smart TV ou celular até a configuração de qualidade H265 e renovação do seu acesso.",
  },
];

export const FULL_FAQ: FaqItem[] = [
  ...HOME_FAQ,
  {
    q: "Qual a velocidade de internet recomendada para assistir em 4K no MetaPlayer?",
    a: "Para qualidade SD e HD, uma conexão de 10 a 15 Mbps atende com folga. Para transmissões em Full HD e 4K H265 com máxima fluidez, recomendamos pelo menos 25 Mbps, preferencialmente via cabo Ethernet ou Wi-Fi 5 GHz.",
  },
  {
    q: "O catálogo inclui filmes legendados, desenhos e categoria adulto?",
    a: "Sim. Todos os planos do MetaPlayer incluem mais de 35.000 canais, catálogo sob demanda com filmes e séries dublados e legendados, programação infantil (Desenhos e Kids), esportes completos e categoria Adulto (+18) protegida por senha.",
  },
  {
    q: "Posso usar o MetaPlayer em mais de uma tela?",
    a: "Cada assinatura padrão contempla uma conexão simultânea ativa. Caso sua residência precise assistir em duas ou mais telas ao mesmo tempo, basta solicitar pontos adicionais pelo WhatsApp.",
  },
  {
    q: "A renovação dos planos é automática?",
    a: "Não há cobrança surpresa no cartão. Quando o período do seu plano Mensal, Trimestral, Semestral ou Anual estiver próximo do fim, você escolhe quando renovar pelo WhatsApp ou pelo checkout oficial.",
  },
];
