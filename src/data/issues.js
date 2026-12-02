// Career data as work items. Text comes from the PM/PO CV (EN) and its PT translation.
// Bilingual fields are { pt, en }; read them with tx() from '@/lib/i18n'.
// Dates are 'YYYY-MM'. end: null means ongoing.

export const TODAY = '2026-11';

export const epics = [
  {
    key: 'MR-1', type: 'epic', status: 'done', start: '2013-09', end: '2016-06', yearOnly: true,
    title: { pt: 'Licenciatura em Gestão Hoteleira', en: "Bachelor's Degree in Hotel Management" },
    org: { pt: 'Universidade Europeia, Lisboa', en: 'Universidade Europeia, Lisbon' },
    dates: { pt: '2013 - 2016', en: '2013 - 2016' },
    labels: ['Education'],
    description: {
      pt: ['Licenciatura em Gestão Hoteleira na Universidade Europeia, em Lisboa.', 'Programa Erasmus em 2015 na Universidad Europea de Canarias, em Tenerife.'],
      en: ["Bachelor's Degree in Hotel Management, Universidade Europeia, Lisbon.", 'Erasmus Programme in 2015 at Universidad Europea de Canarias, Tenerife.'],
    },
    children: [
      { key: 'MR-7', type: 'task', status: 'done', title: { pt: 'Licenciatura concluída', en: 'Degree completed' }, description: { pt: 'Universidade Europeia, Lisboa (2013 - 2016).', en: 'Universidade Europeia, Lisbon (2013 - 2016).' } },
      { key: 'MR-8', type: 'task', status: 'done', title: { pt: 'Programa Erasmus (2015)', en: 'Erasmus Programme (2015)' }, description: { pt: 'Universidad Europea de Canarias, em Tenerife (2015).', en: 'Universidad Europea de Canarias, Tenerife (2015).' } },
    ],
  },
  {
    key: 'MR-2', type: 'epic', status: 'done', start: '2016-07', end: '2019-06',
    title: { pt: 'Hotelaria · Guest Relations & Front Office', en: 'Hospitality · Guest Relations & Front Office' },
    org: { pt: 'Ritz-Carlton Penha Longa · Myriad by SANA Hotels · Upon Lisbon Prime Residences', en: 'Ritz-Carlton Penha Longa · Myriad by SANA Hotels · Upon Lisbon Prime Residences' },
    dates: { pt: 'Jul 2016 - Jun 2019', en: 'Jul 2016 - Jun 2019' },
    labels: ['Stakeholders', 'Coaching'],
    description: {
      pt: ['Guest Relations & Front Office em hotéis de 5 estrelas.'],
      en: ['Guest Relations & Front Office at 5-star properties.'],
    },
    children: [
      { key: 'MR-9', type: 'story', status: 'done', labels: ['Stakeholders'],
        title: { pt: 'Hóspedes VIP e service recovery', en: 'VIP guests and service recovery' },
        description: { pt: 'Geri hóspedes VIP e service recovery em hotéis de 5 estrelas; promovida a Guest Relations em 6 meses no Myriad by SANA.', en: 'Managed VIP guests and service recovery at 5-star properties; promoted to Guest Relations within 6 months at Myriad by SANA.' } },
      { key: 'MR-10', type: 'story', status: 'done', labels: ['Coaching'],
        title: { pt: 'Formação de equipas de front office', en: 'Front office team training' },
        description: { pt: 'Formei equipas de front office segundo os padrões de auditoria da marca e coordenei uma equipa de estagiários no Ritz-Carlton Penha Longa, incluindo cross-training no Ritz-Carlton Budapeste.', en: 'Trained front office teams to brand audit standards and coordinated a team of trainees at Ritz-Carlton Penha Longa, including cross-training at Ritz-Carlton Budapest.' } },
      { key: 'MR-37', type: 'story', status: 'done', labels: ['Stakeholders'],
        title: { pt: 'Estadias VIP e high profile', en: 'VIP and high-profile stays' },
        description: { pt: 'Organizei estadias de celebridades e hóspedes high profile, com serviço totalmente personalizado segundo os standards da marca.', en: 'Organised stays for celebrities and high-profile guests, with fully personalised service to brand standards.' } },
    ],
  },
  {
    key: 'MR-3', type: 'epic', status: 'done', start: '2019-06', end: '2020-09',
    title: { pt: 'Hostmaker (Houst) · Guest Relations', en: 'Hostmaker (Houst) · Guest Relations' },
    org: { pt: 'Hostmaker (Houst)', en: 'Hostmaker (Houst)' },
    dates: { pt: 'Jun 2019 - Set 2020', en: 'Jun 2019 - Sep 2020' },
    labels: ['Stakeholders', 'Processes'],
    note: { pt: 'A Houst é a empresa que adquiriu a Hostmaker.', en: 'Houst is the company that acquired Hostmaker.' },
    description: {
      pt: ['Guest Relations com equipas, proprietários e hóspedes em várias cidades europeias.'],
      en: ['Guest Relations across teams, property hosts and guests in multiple European cities.'],
    },
    recommendations: [1, 2],
    children: [
      { key: 'MR-11', type: 'story', status: 'done', labels: ['Stakeholders'],
        title: { pt: 'Ponto central de contacto entre equipas', en: 'Central point of contact across teams' },
        description: { pt: 'Ponto central de contacto entre equipas de manutenção, proprietários e hóspedes em várias cidades europeias, a coordenar ordens de trabalho e a resolver problemas operacionais.', en: 'Central point of contact between maintenance teams, property hosts and guests across multiple European cities, coordinating work orders and resolving operational issues.' } },
      { key: 'MR-12', type: 'story', status: 'done', labels: ['Processes'],
        title: { pt: 'Melhorias aos processos de serviço', en: 'Service process improvements' },
        description: { pt: 'Identifiquei e propus melhorias aos processos de serviço, contribuindo para uma experiência do hóspede mais escalável e consistente.', en: 'Identified and proposed improvements to service processes, contributing to a more scalable and consistent guest experience.' } },
      { key: 'MR-36', type: 'task', status: 'done', labels: ['Processes'],
        title: { pt: 'Agenda e tarefas da equipa de manutenção', en: 'Maintenance team schedule and tasks' },
        description: { pt: 'Fui responsável pela agenda e pelas tarefas da equipa de manutenção e pela comunicação com os proprietários sobre os problemas a resolver.', en: 'Managed the maintenance team schedule and tasks, and kept property hosts informed about the issues being resolved.' } },
    ],
  },
  {
    key: 'MR-4', type: 'epic', status: 'done', start: '2021-01', end: '2023-12',
    title: { pt: 'Vodafone Business · Account Manager (B2B)', en: 'Vodafone Business · Account Manager (B2B)' },
    org: { pt: 'Vodafone Business', en: 'Vodafone Business' },
    dates: { pt: 'Jan 2021 - Dez 2023', en: 'Jan 2021 - Dec 2023' },
    labels: ['Sales', 'Stakeholders', 'Clients'],
    description: {
      pt: ['Account Manager B2B com uma carteira de ~200 PME.'],
      en: ['B2B Account Manager for a portfolio of ~200 SMEs.'],
    },
    recommendations: [0],
    children: [
      { key: 'MR-13', type: 'story', status: 'done', labels: ['Clients'],
        title: { pt: '~200 PME e ~30% mais faturação', en: '~200 SMEs and ~30% billing growth' },
        description: { pt: 'Geri uma carteira de ~200 PME e fiz crescer a faturação total ~30% em 3 anos, com upsell e cross-sell.', en: 'Managed a portfolio of ~200 SMEs, growing total billing by ~30% over 3 years through upsell and cross-sell.' } },
      { key: 'MR-14', type: 'story', status: 'done', labels: ['Clients'],
        title: { pt: 'Churn abaixo de 1%', en: 'Churn below 1%' },
        description: { pt: 'Mantive o churn abaixo de 1% com acompanhamento proativo, análise de faturação e gestão de conta dedicada.', en: 'Kept client churn below 1% through proactive follow-up, billing analysis and dedicated account management.' } },
      { key: 'MR-15', type: 'story', status: 'done', labels: ['Stakeholders', 'Requirements'],
        title: { pt: 'Propostas para setor privado e público', en: 'Proposals for private and public sector' },
        description: { pt: 'Preparei propostas à medida para clientes privados e do setor público, incluindo câmaras municipais, a trabalhar com os seus responsáveis técnicos.', en: 'Prepared tailored proposals for private and public-sector clients, including municipal councils, working with their technical stakeholders.' } },
      { key: 'MR-34', type: 'story', status: 'done', labels: ['Sales'],
        title: { pt: 'Angariação de novos clientes', en: 'New client acquisition' },
        description: { pt: 'Angariei novos clientes com prospeção outbound e propostas à medida, alargando continuamente a carteira.', en: 'Acquired new clients through outbound prospecting and tailored proposals, continuously expanding the portfolio.' } },
      { key: 'MR-35', type: 'task', status: 'done', labels: ['Clients'],
        title: { pt: 'Acompanhamento dedicado e reclamações', en: 'Dedicated follow-up and complaints' },
        description: { pt: 'Fiz o acompanhamento dedicado dos clientes da carteira e geri reclamações até à resolução.', en: 'Provided dedicated follow-up to portfolio clients and handled complaints through to resolution.' } },
    ],
  },
  {
    key: 'MR-5', type: 'epic', status: 'done', start: '2024-01', end: '2025-06',
    title: { pt: 'DIG-IN · Business Developer Associate', en: 'DIG-IN · Business Developer Associate' },
    org: { pt: 'DIG-IN', en: 'DIG-IN' },
    dates: { pt: 'Jan 2024 - Jun 2025', en: 'Jan 2024 - Jun 2025' },
    labels: ['Sales', 'Clients', 'Data'],
    description: {
      pt: ['SaaS de market intelligence para HoReCa, com cobertura na Europa e no Brasil.'],
      en: ['HoReCa market intelligence SaaS covering Europe and Brazil.'],
    },
    children: [
      { key: 'MR-16', type: 'story', status: 'done', labels: ['Clients', 'Data'],
        title: { pt: 'Carteira mista de clientes e parceiros', en: 'Mixed portfolio of clients and partners' },
        description: { pt: 'Geri uma carteira mista de clientes B2B e marcas parceiras, usando dados de mercado para identificar oportunidades de crescimento.', en: 'Managed a mixed portfolio of B2B clients and brand partners, using market data to identify growth opportunities.' } },
      { key: 'MR-17', type: 'story', status: 'done', labels: ['Stakeholders', 'Data'],
        title: { pt: 'Propostas, reuniões e campanhas', en: 'Proposals, meetings and campaigns' },
        description: { pt: 'Construí propostas à medida, coordenei reuniões com clientes e apoiei campanhas de marketing estratégicas com dados.', en: 'Built tailored proposals, coordinated client meetings and supported strategic marketing campaigns with data.' } },
      { key: 'MR-32', type: 'story', status: 'done', labels: ['Sales', 'Stakeholders'],
        title: { pt: 'Apresentar soluções a equipas de marketing e insights', en: 'Presenting solutions to marketing and insights teams' },
        description: { pt: 'Apresentei as capacidades e soluções da DIG-IN a equipas de marketing e insights, e identifiquei oportunidades em que dados e comunicação apoiam os objetivos da marca.', en: "Presented DIG-IN's capabilities and solutions to marketing and insights teams, identifying opportunities where data and communication support brand goals." } },
      { key: 'MR-33', type: 'task', status: 'done', labels: ['Stakeholders'],
        title: { pt: 'Alinhamento entre equipas internas e clientes', en: 'Alignment between internal teams and clients' },
        description: { pt: 'Acompanhei parcerias e mantive o alinhamento entre as equipas internas e os clientes.', en: 'Followed up partnerships and kept internal teams and clients aligned.' } },
      { key: 'MR-18', type: 'milestone', status: 'done', labels: [],
        title: { pt: 'Promoção a Business Development Manager', en: 'Promoted to Business Development Manager' },
        description: { pt: 'Promovida a Business Development Manager ao fim de 17 meses.', en: 'Promoted to Business Development Manager after 17 months.' } },
    ],
  },
  {
    key: 'MR-6', type: 'epic', status: 'inprogress', start: '2025-06', end: null,
    title: { pt: 'DIG-IN · Business Development Manager', en: 'DIG-IN · Business Development Manager' },
    org: { pt: 'DIG-IN', en: 'DIG-IN' },
    dates: { pt: 'Jun 2025 - Presente', en: 'Jun 2025 - Present' },
    labels: ['Delivery', 'Product', 'Sales', 'Stakeholders'],
    team: ['Tech', 'Marketing', 'Data', 'Support'],
    description: {
      pt: ['SaaS de market intelligence para HoReCa, com cobertura na Europa e no Brasil. Giro projetos de cliente desde o briefing até à entrega, faço o papel de product manager nos pilotos de dados e defini requisitos e prioridades para as plataformas internas da equipa. Em paralelo, continuo a vender: acompanho o ciclo de venda completo, do primeiro contacto ao fecho.'],
      en: ['HoReCa market intelligence SaaS covering Europe and Brazil. I manage client projects from brief to hand-off, act as product manager on data pilots, and defined requirements and priorities for the internal platforms my team runs on. Alongside this, I still sell, owning the full sales cycle from first contact to close.'],
    },
    children: [
      { key: 'MR-19', type: 'story', status: 'inprogress', labels: ['Delivery', 'Requirements'],
        title: { pt: 'Gerir projetos de cliente de ponta a ponta', en: 'Manage client projects end to end' },
        streams: { pt: ['Site e app', 'Comunicação', 'Dados & dashboards'], en: ['Website & app', 'Communication', 'Data & dashboards'] },
        description: { pt: 'Giro projetos de cliente de ponta a ponta em três frentes: desenvolvimento de site e app para um cliente pagante, pacotes de comunicação, e pedidos de dados e dashboards. Recolho as necessidades do cliente, defino requisitos e prioridades e passo à equipa certa.', en: 'Manage client projects end to end across three streams: website and app development for a paying client, communication packages, and data and dashboard requests. Capture client needs, define requirements and priorities, and hand over to the right team.' } },
      { key: 'MR-20', type: 'story', status: 'inprogress', labels: ['Delivery', 'Stakeholders'],
        title: { pt: 'Passar projetos às equipas e acompanhar a entrega', en: 'Hand projects to the teams and track delivery' },
        description: { pt: 'Passo cada projeto à equipa certa (tech, marketing, dados ou suporte, conforme o projeto) e acompanho pedidos, prazos, dependências e trade-offs até à entrega.', en: 'Hand each project over to the right team (tech, marketing, data or support, depending on the project) and track requests, timelines, dependencies and trade-offs through to delivery.' } },
      { key: 'MR-21', type: 'task', status: 'inprogress', labels: ['Delivery'],
        title: { pt: 'Acompanhar execução, prazos e resultados', en: 'Track execution, deadlines and results' },
        description: { pt: 'Acompanho a execução no Airtable, no Asana e em ferramentas internas, a monitorizar prazos e resultados, e mantenho os clientes a par durante a entrega. Todos os prazos assumidos foram cumpridos; os projetos levaram a clientes fechados e retidos.', en: 'Track execution in Airtable, Asana and internal tools, monitoring deadlines and results, and keep clients updated through delivery. Every committed deadline met; projects led to closed and retained clients.' } },
      { key: 'MR-22', type: 'story', status: 'done', labels: ['Requirements', 'Processes'],
        title: { pt: 'Planning hub, construído de raiz', en: 'Planning hub, built from scratch' },
        description: { pt: 'Construí o planning hub de raiz, definindo requisitos e prioridades. Hoje é usado por várias equipas e centraliza a operação.', en: 'Built the planning hub from scratch, defining requirements and priorities. It is now used across multiple teams and centralises operations.' } },
      { key: 'MR-23', type: 'story', status: 'done', labels: ['Requirements', 'Processes'],
        title: { pt: 'CRM interno', en: 'Internal CRM' },
        description: { pt: 'Ajudei a construir o CRM, definindo requisitos e prioridades. Hoje é usado por várias equipas e centraliza a operação.', en: 'Helped build the CRM, defining requirements and priorities. It is now used across multiple teams and centralises operations.' } },
      { key: 'MR-24', type: 'task', status: 'inprogress', labels: ['Data'],
        title: { pt: 'Dashboards de cliente com a equipa de dados', en: 'Client dashboards with the data team' },
        description: { pt: 'Trabalho com a equipa de dados para dar forma aos dashboards dos clientes, do pedido à entrega.', en: 'Work with the data team to shape client dashboards, from request to delivery.' } },
      { key: 'MR-25', type: 'task', status: 'inprogress', labels: ['Clients', 'Coaching'],
        title: { pt: '~80 contas B2B e pipeline de 60+ oportunidades', en: '~80 B2B accounts and a 60+ opportunity pipeline' },
        description: { pt: 'Em paralelo com a entrega, giro ~80 contas B2B ativas e um pipeline de 60+ oportunidades; acompanho colegas mais juniores e represento a empresa em reuniões-chave com clientes.', en: 'Alongside delivery, manage ~80 active B2B accounts and a 60+ opportunity pipeline; coach junior colleagues and represent the company in key client meetings.' } },
      { key: 'MR-27', type: 'story', status: 'inprogress', labels: ['Sales', 'Clients'],
        title: { pt: 'Ciclo de venda completo', en: 'End-to-end sales cycle' },
        description: { pt: 'Vendo a marcas de FMCG e grupos de restauração e acompanho o ciclo completo: prospeção, discovery, demo, definição do piloto, proposta e fecho. As minhas vendas cresceram 122,9% de 2024 para 2025 e 48,8% em 2026 face ao mesmo período de 2025 (dados até junho).', en: 'Sell to FMCG brands and restaurant groups, owning the full cycle from prospecting and discovery to demo, pilot scoping, proposal and close. My sales grew 122.9% from 2024 to 2025, and 48.8% in 2026 versus the same period of 2025 (data to June).' } },
      { key: 'MR-28', type: 'story', status: 'inprogress', labels: ['Product', 'Data', 'Requirements'],
        title: { pt: 'Pilotos de dados, no papel de product manager', en: 'Data pilots, in a product manager role' },
        description: { pt: 'Nos pilotos de dados, defino o âmbito com o cliente, passo os requisitos à equipa de dados, acompanho e valido a construção e apresento os resultados e os próximos passos. Por vezes construo eu própria o piloto, com ferramentas de IA e bases de dados.', en: 'On data pilots, I define the scope with the client, hand the requirements to the data team, track and validate the build, and present the results and next steps. Sometimes I build the pilot myself, using AI tools and databases.' } },
      { key: 'MR-29', type: 'task', status: 'inprogress', labels: ['Sales', 'Data'],
        title: { pt: 'Casos comerciais com dados de mercado', en: 'Commercial cases built on market data' },
        description: { pt: 'Transformo dados de mercado em casos comerciais à medida: mostro aos clientes onde crescer, que outlets trabalhar e como se comparam com a concorrência.', en: 'Translate market data into tailored commercial cases, showing clients where to grow, which outlets to target and how they compare to competitors.' } },
      { key: 'MR-30', type: 'task', status: 'inprogress', labels: ['Stakeholders', 'Sales'],
        title: { pt: 'Reuniões com clientes e equipas internas', en: 'Meetings with clients and internal teams' },
        description: { pt: 'Participo em reuniões estratégicas, processos de venda e negociações, e faço a ponte entre os clientes e as equipas internas.', en: 'Take part in strategic meetings, sales processes and negotiations, and bridge clients and internal teams.' } },
      { key: 'MR-31', type: 'task', status: 'inprogress', labels: ['Sales'],
        title: { pt: 'Qualificação de oportunidades com MEDDICC', en: 'Opportunity qualification with MEDDICC' },
        description: { pt: 'Qualifico e acompanho oportunidades com MEDDIC/MEDDICC.', en: 'Qualify and manage opportunities with MEDDIC/MEDDICC.' } },
      { key: 'MR-26', type: 'task', status: 'todo', labels: [], cta: true,
        title: { pt: 'Próximo projeto: na sua equipa', en: 'Next project: on your team' },
        description: { pt: 'Procuro uma função de Project ou Product Management. Se este ticket é seu, crie um pedido e falamos.', en: "I'm looking for a Project or Product Management role. If this ticket is yours, create a request and let's talk." } },
    ],
  },
];

// Display order for the current role: PM work first, then sales.
const ORDER = { 'MR-6': ['MR-19', 'MR-28', 'MR-20', 'MR-21', 'MR-24', 'MR-22', 'MR-23', 'MR-27', 'MR-29', 'MR-30', 'MR-31', 'MR-25', 'MR-26'] };
epics.forEach(e => { const o = ORDER[e.key]; if (o) e.children.sort((x, y) => o.indexOf(x.key) - o.indexOf(y.key)); });

// Flat list of every work item, with parent key on children.
export const allIssues = epics.flatMap(e => [e, ...e.children.map(c => ({ ...c, parent: e.key }))]);
export const findIssue = key => allIssues.find(i => i.key === key);

// Summary stat cards (all from the CV).
export const stats = [
  { value: '100%', label: { pt: 'dos prazos assumidos cumpridos', en: 'of committed deadlines met' }, source: 'MR-21', icon: 'check' },
  { value: '3', label: { pt: 'frentes de projetos de cliente: site e app, comunicação, dados', en: 'client project streams: website & app, communication, data' }, source: 'MR-19', icon: 'users' },
  { value: '8', label: { pt: 'ferramentas e plataformas que construí', en: 'tools and platforms I have built' }, anchor: 'built', icon: 'layers' },
  { value: '17', label: { pt: 'meses de Associate a Manager', en: 'months from Associate to Manager' }, source: 'MR-18', icon: 'trend' },
];

export const commercial = [
  { value: '+122,9%', label: { pt: 'nas minhas vendas, 2024→2025', en: 'in my sales, 2024→2025' }, source: 'MR-27' },
  { value: '+48,8%', label: { pt: 'nas minhas vendas em 2026 vs. 2025 (até junho)', en: 'in my sales, 2026 vs 2025 (to June)' }, source: 'MR-27' },
  { value: '~80', label: { pt: 'contas B2B ativas', en: 'active B2B accounts' }, source: 'MR-25' },
  { value: '60+', label: { pt: 'oportunidades em pipeline', en: 'opportunities in pipeline' }, source: 'MR-25' },
  { value: '~30%', label: { pt: 'crescimento de faturação (Vodafone)', en: 'billing growth (Vodafone)' }, source: 'MR-13' },
  { value: '<1%', label: { pt: 'churn (Vodafone)', en: 'churn (Vodafone)' }, source: 'MR-14' },
];

// Everything built (from the sales CV list, plus the CRM, the business site and both CVs).
export const built = [
  { icon: 'bot', label: { pt: 'Agents', en: 'Agents' }, where: 'DIG-IN' },
  { icon: 'workflow', label: { pt: 'Fluxos de trabalho automatizados', en: 'Automated workflows' }, where: 'DIG-IN' },
  { icon: 'dashboard', label: { pt: 'Dashboards', en: 'Dashboards' }, where: 'DIG-IN' },
  { icon: 'calendar', label: { pt: 'Planning hubs', en: 'Planning hubs' }, where: 'DIG-IN', issue: 'MR-22' },
  { icon: 'crm', label: { pt: 'CRM interno (ajudei a construir)', en: 'Internal CRM (helped build)' }, where: 'DIG-IN', issue: 'MR-23' },
  { icon: 'cv', label: { pt: 'Este CV interativo (e a versão comercial)', en: 'This interactive CV (and the sales edition)' }, personal: true, code: 'https://github.com/monicalcrocha/monica-rocha-cv-pm' },
  { icon: 'wallet', label: { pt: 'Ferramenta de gestão financeira pessoal', en: 'Personal finance management tool' }, personal: true, code: 'https://github.com/monicalcrocha/financas-casa' },
  { icon: 'globe', label: { pt: 'Site de apresentação para negócio próprio', en: 'Presentation website for my own business' }, personal: true, code: 'https://github.com/monicalcrocha/portfolio-ugc' },
];

// Recent activity: only events with a known date.
export const activity = [
  { date: { pt: 'Dez 2026', en: 'Dec 2026' }, text: { pt: 'concluiu o curso Scrum Inc.: Registered Scrum Basics™', en: 'completed the Scrum Inc. course Registered Scrum Basics™' }, link: '/releases' },
  { date: { pt: 'Nov 2026', en: 'Nov 2026' }, text: { pt: 'concluiu o curso Atlassian: Manage your content in Confluence', en: 'completed the Atlassian course Manage your content in Confluence' }, link: '/releases' },
  { date: { pt: 'Nov 2026', en: 'Nov 2026' }, text: { pt: 'concluiu o curso Atlassian: Get started quickly with Jira', en: 'completed the Atlassian course Get started quickly with Jira' }, link: '/releases' },
  { date: { pt: 'Jun 2025', en: 'Jun 2025' }, key: 'MR-6', text: { pt: 'criou', en: 'created' } },
  { date: { pt: 'Jun 2025', en: 'Jun 2025' }, key: 'MR-18', text: { pt: 'concluiu', en: 'completed' } },
  { date: { pt: 'Jan 2024', en: 'Jan 2024' }, key: 'MR-5', text: { pt: 'criou', en: 'created' } },
  { date: { pt: 'Dez 2023', en: 'Dec 2023' }, key: 'MR-4', text: { pt: 'concluiu', en: 'completed' } },
  { date: { pt: 'Jan 2021', en: 'Jan 2021' }, key: 'MR-4', text: { pt: 'criou', en: 'created' } },
];

export const skills = {
  pt: ['Coordenação de projetos e entregas', 'Requisitos e priorização', 'Gestão de prazos e dependências', 'Gestão de stakeholders e clientes', 'Colaboração com equipas multidisciplinares', 'Desenho de processos e ferramentas internas', 'Coaching e apoio à equipa', 'Workflows com IA e automação', 'Vendas B2B e negociação'],
  en: ['Project & Delivery Coordination', 'Requirements & Prioritisation', 'Timeline & Dependency Tracking', 'Stakeholder & Client Management', 'Cross-functional Collaboration', 'Process & Internal Tool Design', 'Coaching & Team Support', 'AI-assisted Workflows & Automation', 'B2B Sales & Negotiation'],
};

export const languages = {
  pt: [['Português', 'Nativo'], ['Inglês', 'Fluente'], ['Espanhol', 'Avançado']],
  en: [['Portuguese', 'Native'], ['English', 'Fluent'], ['Spanish', 'Advanced']],
};

// Hiring sprint for the Backlog view.
export const sprint = [
  { key: 'HIRE-1', status: 'inprogress', title: { pt: 'Ler o CV da Mónica', en: "Read Mónica's CV" }, who: 'you' },
  { key: 'HIRE-2', status: 'todo', title: { pt: 'Marcar uma primeira conversa', en: 'Book a first conversation' }, who: 'you', cta: true },
  { key: 'HIRE-3', status: 'todo', title: { pt: 'Entrevista com a equipa', en: 'Interview with the team' }, who: 'both' },
  { key: 'HIRE-4', status: 'todo', title: { pt: 'Proposta', en: 'Offer' }, who: 'you' },
  { key: 'HIRE-5', status: 'todo', title: { pt: 'Contratação', en: 'Hire' }, who: 'both' },
];

// Releases = education & certifications.
export const releases = [
  { name: 'Scrum Inc. (Agile Education)', status: 'released', date: { pt: '2 dez 2026', en: '2 Dec 2026' },
    items: [{ title: 'Registered Scrum Basics™', url: '/files/RegisteredScrumBasics.pdf' }] },
  { name: 'Atlassian', status: 'released', date: { pt: '30 nov 2026', en: '30 Nov 2026' },
    items: [
      { title: 'Get started quickly with Jira', url: '/files/GetStartedQuicklyWithJira.pdf' },
      { title: 'Manage your content in Confluence', url: '/files/ManageYourContentInConfluence.pdf' },
    ] },
  { name: 'Anthropic', status: 'released',
    items: [
      { title: 'AI Fluency: Framework & Foundations', url: '/files/AIFluency-FrameworkFoundations.jpg' },
      { title: 'Claude 101', url: '/files/certificate-ugfs6dv58peg-1774385394.pdf' },
      { title: 'Claude Code 101', url: '/files/ClaudeCode101.jpg' },
      { title: 'Introduction to Claude Cowork', url: '/files/certificate-cbqoczianjqi-1774562976.pdf' },
      { title: 'Introduction to Agent Skills', url: '/files/Introductiontoagentskills.jpg' },
      { title: 'Introduction to Subagents', url: '/files/Introductiontosubagents.jpg' },
    ] },
  { name: 'Laboratório da IA', status: 'released',
    items: [
      { title: { pt: 'IA e Automação', en: 'AI and Automation' }, url: '/files/Certificado-MonicaLinoCoelhoRocha-IA-Automacoes-02_signed.pdf' },
      { title: { pt: 'Assistentes GPT', en: 'GPT Assistants' } },
    ] },
  { name: 'Santander Open Academy', status: 'released',
    items: [
      { title: { pt: 'Pensamento Crítico & Resolução de Problemas', en: 'Critical Thinking & Problem Solving' }, url: '/files/PensamentoCriticoResolucaodeProblemas.pdf' },
      { title: { pt: 'Gestão do Tempo', en: 'Time Management' }, url: '/files/TimeManagement.pdf' },
      { title: { pt: 'Negociação', en: 'Negotiation' }, url: '/files/Negotiation.pdf' },
      { title: { pt: 'Automação de Marketing', en: 'Marketing Automation' }, url: '/files/AutomacaodeMarketing.pdf' },
      { title: 'Master AI with Gemini', url: '/files/MasterAIwithGemini.pdf' },
      { title: { pt: 'Fundamentos do ChatGPT', en: 'ChatGPT Fundamentals' }, url: '/files/FundamentosdoChatGPT.pdf' },
      { title: { pt: 'Google: IA e Produtividade', en: 'Google: AI & Productivity' }, url: '/files/GoogleInteligenciaArtificialeProdutividade.pdf' },
    ] },
  { name: 'IBM (Coursera)', status: 'released', items: [{ title: 'Introduction to Data Analytics' }] },
  { name: { pt: 'Licenciatura em Gestão Hoteleira', en: "Bachelor's in Hotel Management" }, status: 'released', date: { pt: '2016', en: '2016' },
    items: [{ title: { pt: 'Universidade Europeia, Lisboa · Erasmus em 2015 na Universidad Europea de Canarias, Tenerife', en: 'Universidade Europeia, Lisbon · Erasmus in 2015 at Universidad Europea de Canarias, Tenerife' } }], issue: 'MR-1' },
  { name: { pt: 'Outros', en: 'Other' }, status: 'released',
    items: [{ title: { pt: 'Gestão e Organização de Eventos', en: 'Event Management & Organisation' } }, { title: { pt: 'LinkedIn Learning: outros cursos e workshops', en: 'LinkedIn Learning: other courses and workshops' } }] },
];

// Components = tools.
export const components = [
  { name: 'Project & Collaboration', tools: 'Jira, Confluence, Asana, Trello, Slack' },
  { name: 'CRM & Data', tools: 'Airtable, Supabase, Salesforce, Zendesk, Excel, Looker Studio' },
  { name: 'Build & Automation', tools: { pt: 'Base44, Vercel, Claude Code; workflows com IA e prompt design', en: 'Base44, Vercel, Claude Code; AI-assisted workflows and prompt design' } },
  { name: 'Code & Delivery', tools: { pt: 'GitHub (código e controlo de versões)', en: 'GitHub (code and version control)' } },
  { name: 'Presentation', tools: 'PowerPoint, Google Slides, Canva, Claude Design' },
];
