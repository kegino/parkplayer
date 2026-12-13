export interface FaqItem {
  q: string;
  a: string;
}

export const HOME_FAQ: FaqItem[] = [
  {
    q: "O que é o ParkPlayer e para que serve o código 98653?",
    a: "O ParkPlayer é uma plataforma completa de streaming IPTV para toda a família, reunindo mais de 35.000 canais ao vivo, filmes, séries, desenhos e esportes em até 4K. O código 98653 é o identificador oficial usado no atendimento e na ativação para garantir acesso ao servidor correto e ao suporte direto.",
  },
  {
    q: "O ParkPlayer trava durante jogos ao vivo ou finais de semana?",
    a: "Não. Os fluxos do ParkPlayer utilizam compressão H265 de alta eficiência combinada com rotas brasileiras dedicadas. Isso reduz o consumo de banda e mantém a imagem fluida em 4K, Full HD ou HD mesmo nos horários de pico, como clássicos de futebol e estreias.",
  },
  {
    q: "Em quais aparelhos posso instalar e usar o ParkPlayer?",
    a: "O ParkPlayer é compatível com Smart TVs (Samsung Tizen, LG webOS, Android TV, Google TV e Roku), TV Box, Amazon Fire Stick, celulares Android e iPhone, computadores e receptores MAG. Também aceita listas M3U e protocolos HLS, MPEGTS e RTMP.",
  },
  {
    q: "Existe teste grátis antes de contratar um plano?",
    a: "Sim. Você pode solicitar um teste grátis diretamente pelo WhatsApp (+55 62 98265-8713). O acesso temporário libera a grade completa para você conferir qualidade de imagem, estabilidade na sua internet e organização dos canais antes de assinar.",
  },
  {
    q: "O catálogo infantil e a categoria Adulto (+18) têm controle de acesso?",
    a: "Sim. A grade organiza os desenhos e conteúdos infantis em uma área dedicada e mantém toda a seção Adulto (+18) protegida por senha (PIN parental), garantindo tranquilidade para famílias com crianças em casa.",
  },
  {
    q: "Como funciona o pagamento e o prazo de ativação?",
    a: "Você escolhe entre os planos Mensal (R$35), Trimestral (R$90), Semestral (R$170) ou Anual (R$280), conclui o pagamento via Pix, cartão ou boleto no link oficial e recebe suas credenciais de ativação em poucos minutos pelo WhatsApp.",
  },
];

export const FULL_FAQ: FaqItem[] = [
  ...HOME_FAQ,
  {
    q: "Qual velocidade de internet é recomendada para rodar em 4K?",
    a: "Para transmissões em HD recomendamos pelo menos 10 Mbps; para Full HD, 15 Mbps; e para canais e filmes em 4K com codec H265, uma conexão estável a partir de 25 Mbps. Sempre que possível, usar cabo de rede ou Wi-Fi 5 GHz melhora ainda mais a estabilidade.",
  },
  {
    q: "Os filmes e séries contam com áudio dublado e opções legendadas?",
    a: "Sim. O catálogo sob demanda do ParkPlayer traz milhares de títulos atualizados semanalmente, com faixas dubladas em português e versões com áudio original e legenda.",
  },
  {
    q: "Quantas telas posso utilizar na assinatura?",
    a: "Cada assinatura padrão inclui uma conexão simultânea ativa. Caso sua casa tenha mais de uma TV assistindo ao mesmo tempo, nossa equipe no WhatsApp orienta sobre a adição de pontos extras com desconto.",
  },
  {
    q: "Como funciona a renovação quando o período termina?",
    a: "Não há cobrança automática surpresa. Quando seu plano estiver perto do vencimento, basta chamar nosso atendimento no WhatsApp com o código 98653 para renovar pelo mesmo período ou migrar para o plano Anual mantendo favoritos e configurações.",
  },
];
