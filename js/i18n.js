(function () {
  var T = {
    "n_home": {"pt": "Início", "en": "Home", "fr": "Accueil", "es": "Inicio"},
    "n_projects": {"pt": "Projetos", "en": "Projects", "fr": "Projets", "es": "Proyectos"},
    "d_projects": {"pt": "Projetos pessoais de desenvolvimento de software, bots para Discord e aplicações.", "en": "Personal software development projects, Discord bots and applications.", "fr": "Projets personnels de développement logiciel, bots Discord et applications.", "es": "Proyectos personales de desarrollo de software, bots de Discord y aplicaciones."},
    "profile_role": {"pt": "Estudante de Desenvolvimento de Software | Python, C#/.NET e Web", "en": "Software Development Student | Python, C#/.NET and Web", "fr": "Étudiant en développement logiciel | Python, C#/.NET et Web", "es": "Estudiante de Desarrollo de Software | Python, C#/.NET y Web"},
    "skill_learning": {"pt": "Em aprendizagem", "en": "Learning", "fr": "En apprentissage", "es": "En aprendizaje"},
    "p_h": {"pt": "Projetos e experiências", "en": "Projects and experience", "fr": "Projets et expériences", "es": "Proyectos y experiencia"},
    "p_lead": {"pt": "Uma seleção de projetos pessoais que mostram o que tenho vindo a construir e as tecnologias que estou a praticar.", "en": "A selection of personal projects showing what I have been building and the technologies I am practising.", "fr": "Une sélection de projets personnels qui montre ce que je construis et les technologies que je pratique.", "es": "Una selección de proyectos personales que muestra lo que he estado construyendo y las tecnologías que practico."},
    "p_personal": {"pt": "Projeto pessoal", "en": "Personal project", "fr": "Projet personnel", "es": "Proyecto personal"},
    "p_prototype": {"pt": "Protótipo", "en": "Prototype", "fr": "Prototype", "es": "Prototipo"},
    "p_kaity_type": {"pt": "Bot para Discord", "en": "Discord bot", "fr": "Bot Discord", "es": "Bot para Discord"},
    "p_kaity_title": {"pt": "Kaity — bot de comunidade", "en": "Kaity — community bot", "fr": "Kaity — bot communautaire", "es": "Kaity — bot de comunidad"},
    "p_kaity_desc": {"pt": "Bot desenvolvido em Python com sistema de níveis baseado em mensagens e atividade de voz, cartões gráficos de nível, comandos de moderação, gestão de permissões e ferramentas de apoio à comunidade.", "en": "A Python bot with message- and voice-based levels, graphical level cards, moderation commands, permission management and community tools.", "fr": "Un bot Python avec des niveaux basés sur les messages et l’activité vocale, des cartes de niveau graphiques, des commandes de modération, la gestion des permissions et des outils communautaires.", "es": "Un bot desarrollado en Python con niveles basados en mensajes y actividad de voz, tarjetas gráficas de nivel, comandos de moderación, gestión de permisos y herramientas para la comunidad."},
    "p_lyra_type": {"pt": "Aplicação desktop", "en": "Desktop application", "fr": "Application de bureau", "es": "Aplicación de escritorio"},
    "p_lyra_title": {"pt": "Toman Store — Discord Rich Presence", "en": "Toman Store — Discord Rich Presence", "fr": "Toman Store — Discord Rich Presence", "es": "Toman Store — Discord Rich Presence"},
    "p_lyra_desc": {"pt": "Aplicação de consola em C#/.NET 8 que comunica com o cliente Discord através do IPC local, atualiza a atividade Rich Presence, alterna imagens e tenta reconectar quando a ligação cai.", "en": "A C#/.NET 8 console application that communicates with the Discord client through local IPC, updates Rich Presence, rotates images and attempts to reconnect if the connection drops.", "fr": "Une application console en C#/.NET 8 qui communique avec le client Discord via IPC local, met à jour le Rich Presence, fait défiler des images et tente de se reconnecter en cas de déconnexion.", "es": "Una aplicación de consola en C#/.NET 8 que se comunica con el cliente de Discord mediante IPC local, actualiza Rich Presence, alterna imágenes e intenta reconectarse si se pierde la conexión."},
    "p_lyra_note": {"pt": "A apresentação do tipo de atividade pode variar consoante a versão do cliente Discord.", "en": "The displayed activity type may vary depending on the Discord client version.", "fr": "Le type d’activité affiché peut varier selon la version du client Discord.", "es": "El tipo de actividad mostrado puede variar según la versión del cliente de Discord."},
    "p_nexora_type": {"pt": "Website multilíngue", "en": "Multilingual website", "fr": "Site web multilingue", "es": "Sitio web multilingüe"},
    "p_nexora_title": {"pt": "Nexora Studio — site institucional", "en": "Nexora Studio — company website", "fr": "Nexora Studio — site institutionnel", "es": "Nexora Studio — sitio institucional"},
    "p_nexora_desc": {"pt": "Protótipo de site com várias páginas para apresentar serviços, loja, contacto e informações de segurança. Inclui estrutura de tradução para português, inglês, francês e espanhol.", "en": "A multi-page website prototype for presenting services, a shop, contact details and security information. It includes translations for Portuguese, English, French and Spanish.", "fr": "Un prototype de site multipage pour présenter des services, une boutique, les coordonnées et des informations de sécurité. Il comprend des traductions en portugais, anglais, français et espagnol.", "es": "Prototipo de sitio web multipágina para presentar servicios, tienda, contacto e información de seguridad. Incluye traducciones al portugués, inglés, francés y español."},
    "p_tags": {"pt": "Tecnologias", "en": "Technologies", "fr": "Technologies", "es": "Tecnologías"},
    "p_note": {"pt": "Os projetos apresentados são trabalhos pessoais. As descrições refletem os ficheiros enviados; algumas funcionalidades dependem da configuração e dos serviços externos utilizados.", "en": "These are personal projects. The descriptions reflect the supplied files; some features depend on configuration and external services.", "fr": "Les projets présentés sont personnels. Les descriptions correspondent aux fichiers fournis ; certaines fonctionnalités dépendent de la configuration et de services externes.", "es": "Los proyectos presentados son personales. Las descripciones reflejan los archivos recibidos; algunas funciones dependen de la configuración y de servicios externos."},
    "home_projects": {"pt": "Ver projetos", "en": "View projects", "fr": "Voir les projets", "es": "Ver proyectos"},
    "home_area_discord": {"pt": "Bots de Discord", "en": "Discord bots", "fr": "Bots Discord", "es": "Bots de Discord"},
    "home_area_discord_desc": {"pt": "Bots de comunidade, níveis, comandos e moderação.", "en": "Community bots, levels, commands and moderation.", "fr": "Bots communautaires, niveaux, commandes et modération.", "es": "Bots de comunidad, niveles, comandos y moderación."},
    "home_area_web": {"pt": "Desenvolvimento web", "en": "Web development", "fr": "Développement web", "es": "Desarrollo web"},
    "home_area_web_desc": {"pt": "Sites, interfaces e páginas com vários idiomas.", "en": "Websites, interfaces and multilingual pages.", "fr": "Sites, interfaces et pages multilingues.", "es": "Sitios, interfaces y páginas multilingües."},
    "home_area_desktop": {"pt": "Aplicações desktop", "en": "Desktop applications", "fr": "Applications de bureau", "es": "Aplicaciones de escritorio"},
    "home_area_desktop_desc": {"pt": "Ferramentas para Windows e integrações com aplicações.", "en": "Windows tools and application integrations.", "fr": "Outils Windows et intégrations d’applications.", "es": "Herramientas para Windows e integraciones de aplicaciones."},
    "n_shop": {"pt": "Loja", "en": "Shop", "fr": "Boutique", "es": "Tienda"},
    "n_serv": {"pt": "Serviços", "en": "Services", "fr": "Services", "es": "Servicios"},
    "n_about": {"pt": "Sobre", "en": "About", "fr": "À propos", "es": "Acerca de"},
    "n_sec": {"pt": "Segurança", "en": "Security", "fr": "Sécurité", "es": "Seguridad"},
    "n_contact": {"pt": "Contato", "en": "Contact", "fr": "Contact", "es": "Contacto"},
    "d_home": {"pt": "Portfólio de desenvolvimento de software, bots para Discord, aplicações desktop e projetos web.", "en": "Software development portfolio featuring Discord bots, desktop apps and web projects.", "fr": "Portfolio de développement logiciel avec des bots Discord, des applications de bureau et des projets web.", "es": "Portafolio de desarrollo de software con bots de Discord, aplicaciones de escritorio y proyectos web."},
    "d_shop": {"pt": "Loja de sites, aplicativos, bots de Discord, Rich Presence, botões e jogos.", "en": "Shop for websites, apps, Discord bots, Rich Presence, buttons and games.", "fr": "Boutique de sites web, applications, bots Discord, Rich Presence, boutons et jeux.", "es": "Tienda de sitios web, aplicaciones, bots de Discord, Rich Presence, botones y juegos."},
    "d_serv": {"pt": "Competências e processo de trabalho: da conversa à entrega.", "en": "Skills and workflow: from first chat to delivery.", "fr": "Compétences et méthode de travail : de la discussion à la livraison.", "es": "Competencias y proceso de trabajo: de la conversación a la entrega."},
    "d_about": {"pt": "Conheça o desenvolvedor da Toman Store e as tecnologias que usa.", "en": "Meet the developer behind Toman Store and the technologies they use.", "fr": "Découvrez le développeur de Toman Store et les technologies qu’il utilise.", "es": "Conoce al desarrollador de Toman Store y las tecnologías que utiliza."},
    "d_sec": {"pt": "Como protegemos segredos, permissões e dependências em cada entrega.", "en": "How we protect secrets, permissions and dependencies in every delivery.", "fr": "Comment nous protégeons les secrets, les permissions et les dépendances à chaque livraison.", "es": "Cómo protegemos secretos, permisos y dependencias en cada entrega."},
    "d_contact": {"pt": "Peça um orçamento para o seu site, app, bot ou jogo.", "en": "Request a quote for your website, app, bot or game.", "fr": "Demandez un devis pour votre site, application, bot ou jeu.", "es": "Pide un presupuesto para tu sitio, app, bot o juego."},
    "c_games": {"pt": "Jogos", "en": "Games", "fr": "Jeux", "es": "Juegos"},
    "b_shop": {"pt": "Ver a loja", "en": "View the shop", "fr": "Voir la boutique", "es": "Ver la tienda"},
    "b_quote": {"pt": "Pedir orçamento", "en": "Request a quote", "fr": "Demander un devis", "es": "Pedir presupuesto"},
    "v1h": {"pt": "Entrega ágil", "en": "Fast delivery", "fr": "Livraison rapide", "es": "Entrega ágil"},
    "v1p": {"pt": "A IA acelera o código; nós definimos, testamos e corrigimos.", "en": "AI speeds up the code; we define, test and fix.", "fr": "L'IA accélère le code ; nous définissons, testons et corrigeons.", "es": "La IA acelera el código; nosotros definimos, probamos y corregimos."},
    "v2h": {"pt": "Transparência total", "en": "Full transparency", "fr": "Transparence totale", "es": "Transparencia total"},
    "v2p": {"pt": "Sem esconder o método: usamos IA em todo o desenvolvimento.", "en": "No hiding our method: we use AI throughout development.", "fr": "Aucune méthode cachée : nous utilisons l'IA dans tout le développement.", "es": "Sin ocultar el método: usamos IA en todo el desarrollo."},
    "v3h": {"pt": "Segurança desde o início", "en": "Security from the start", "fr": "Sécurité dès le départ", "es": "Seguridad desde el inicio"},
    "v3p": {"pt": "Sem segredos expostos, dependências atualizadas e boas práticas.", "en": "No exposed secrets, up-to-date dependencies and best practices.", "fr": "Aucun secret exposé, dépendances à jour et bonnes pratiques.", "es": "Sin secretos expuestos, dependencias actualizadas y buenas prácticas."},
    "shop_p": {"pt": "Escolha um produto e peça o seu. Preços sob orçamento.", "en": "Pick a product and order yours. Prices on quote.", "fr": "Choisissez un produit et commandez le vôtre. Prix sur devis.", "es": "Elige un producto y pide el tuyo. Precios bajo presupuesto."},
    "price": {"pt": "Sob orçamento", "en": "Quote on request", "fr": "Sur devis", "es": "Bajo presupuesto"},
    "order": {"pt": "Pedir", "en": "Order", "fr": "Commander", "es": "Pedir"},
    "p1": {"pt": "Site profissional", "en": "Professional website", "fr": "Site web professionnel", "es": "Sitio web profesional"},
    "p2": {"pt": "Aplicativo", "en": "App", "fr": "Application", "es": "Aplicación"},
    "p3": {"pt": "Bot de Discord", "en": "Discord bot", "fr": "Bot Discord", "es": "Bot de Discord"},
    "p4": {"pt": "Rich Presence", "en": "Rich Presence", "fr": "Rich Presence", "es": "Rich Presence"},
    "p5": {"pt": "Botões e links", "en": "Buttons and links", "fr": "Boutons et liens", "es": "Botones y enlaces"},
    "p6": {"pt": "Jogos", "en": "Games", "fr": "Jeux", "es": "Juegos"},
    "i1": {"pt": "Design responsivo", "en": "Responsive design", "fr": "Design responsive", "es": "Diseño adaptable"},
    "i2": {"pt": "Páginas à medida", "en": "Custom pages", "fr": "Pages sur mesure", "es": "Páginas a medida"},
    "i3": {"pt": "HTTPS e boas práticas", "en": "HTTPS and best practices", "fr": "HTTPS et bonnes pratiques", "es": "HTTPS y buenas prácticas"},
    "i4": {"pt": "Android, Windows ou web app", "en": "Android, Windows or web app", "fr": "Android, Windows ou application web", "es": "Android, Windows o aplicación web"},
    "i5": {"pt": "Interface limpa", "en": "Clean interface", "fr": "Interface épurée", "es": "Interfaz limpia"},
    "i6": {"pt": "Código entregue", "en": "Source code delivered", "fr": "Code source fourni", "es": "Código entregado"},
    "i7": {"pt": "Moderação, logs, níveis", "en": "Moderation, logs, levels", "fr": "Modération, logs, niveaux", "es": "Moderación, registros, niveles"},
    "i8": {"pt": "Comandos e botões", "en": "Commands and buttons", "fr": "Commandes et boutons", "es": "Comandos y botones"},
    "i9": {"pt": "Guia de instalação", "en": "Installation guide", "fr": "Guide d'installation", "es": "Guía de instalación"},
    "i10": {"pt": "Atividade personalizada", "en": "Custom activity", "fr": "Activité personnalisée", "es": "Actividad personalizada"},
    "i11": {"pt": "Programa para Windows", "en": "Windows program", "fr": "Programme pour Windows", "es": "Programa para Windows"},
    "i12": {"pt": "Fácil de iniciar", "en": "Easy to start", "fr": "Facile à lancer", "es": "Fácil de iniciar"},
    "i13": {"pt": "Painéis com botões", "en": "Button panels", "fr": "Panneaux de boutons", "es": "Paneles con botones"},
    "i14": {"pt": "Links e convites estilizados", "en": "Styled links and invites", "fr": "Liens et invitations stylisés", "es": "Enlaces e invitaciones con estilo"},
    "i15": {"pt": "Integração com o servidor", "en": "Server integration", "fr": "Intégration au serveur", "es": "Integración con el servidor"},
    "i16": {"pt": "Jogos simples e protótipos", "en": "Simple games and prototypes", "fr": "Jeux simples et prototypes", "es": "Juegos simples y prototipos"},
    "i17": {"pt": "Web ou desktop", "en": "Web or desktop", "fr": "Web ou bureau", "es": "Web o escritorio"},
    "i18": {"pt": "Conceito à medida", "en": "Custom concept", "fr": "Concept sur mesure", "es": "Concepto a medida"},
    "s_h": {"pt": "Serviços e competências", "en": "Services and skills", "fr": "Services et compétences", "es": "Servicios y competencias"},
    "sk1": {"pt": "Design de interface", "en": "Interface design", "fr": "Design d'interface", "es": "Diseño de interfaces"},
    "sk2": {"pt": "Testes e revisão", "en": "Testing and review", "fr": "Tests et relecture", "es": "Pruebas y revisión"},
    "sk3": {"pt": "Segurança básica", "en": "Basic security", "fr": "Sécurité de base", "es": "Seguridad básica"},
    "sk4": {"pt": "Desenvolvimento com IA", "en": "AI-assisted development", "fr": "Développement assisté par IA", "es": "Desarrollo con IA"},
    "t1h": {"pt": "1. Conversa", "en": "1. Chat", "fr": "1. Discussion", "es": "1. Conversación"},
    "t1p": {"pt": "Percebemos o que precisa e o que é viável.", "en": "We understand what you need and what is feasible.", "fr": "Nous comprenons votre besoin et ce qui est faisable.", "es": "Entendemos lo que necesitas y lo que es viable."},
    "t2h": {"pt": "2. Criação", "en": "2. Building", "fr": "2. Création", "es": "2. Creación"},
    "t2p": {"pt": "Desenvolvemos com IA e revemos cada parte.", "en": "We build with AI and review every part.", "fr": "Nous développons avec l'IA et relisons chaque partie.", "es": "Desarrollamos con IA y revisamos cada parte."},
    "t3h": {"pt": "3. Testes", "en": "3. Testing", "fr": "3. Tests", "es": "3. Pruebas"},
    "t3p": {"pt": "Testamos funcionalidades e verificamos falhas.", "en": "We test features and check for flaws.", "fr": "Nous testons les fonctionnalités et recherchons les failles.", "es": "Probamos funciones y buscamos fallos."},
    "t4h": {"pt": "4. Entrega", "en": "4. Delivery", "fr": "4. Livraison", "es": "4. Entrega"},
    "t4p": {"pt": "Entregamos com instruções claras e suporte inicial.", "en": "We deliver with clear instructions and initial support.", "fr": "Nous livrons avec des instructions claires et un premier support.", "es": "Entregamos con instrucciones claras y soporte inicial."},
    "a_h": {"pt": "Sobre mim", "en": "About me", "fr": "À propos de moi", "es": "Sobre mí"},
    "a_txt": {"pt": "Sou estudante de desenvolvimento de software e gosto de transformar ideias em projetos funcionais. Já desenvolvi bots para Discord, uma aplicação desktop e sites. Tenho prática com Python, C#/.NET, HTML, CSS, JavaScript, PHP e MySQL; atualmente estou a aprender Go.", "en": "I am a software development student who enjoys turning ideas into working projects. I have built Discord bots, a desktop application and websites. I work with Python, C#/.NET, HTML, CSS, JavaScript, PHP and MySQL, and I am currently learning Go.", "fr": "Je suis étudiant en développement logiciel et j’aime transformer des idées en projets fonctionnels. J’ai créé des bots Discord, une application de bureau et des sites web. Je travaille avec Python, C#/.NET, HTML, CSS, JavaScript, PHP et MySQL, et j’apprends actuellement Go.", "es": "Soy estudiante de desarrollo de software y me gusta convertir ideas en proyectos funcionales. He creado bots para Discord, una aplicación de escritorio y sitios web. Trabajo con Python, C#/.NET, HTML, CSS, JavaScript, PHP y MySQL, y actualmente estoy aprendiendo Go."},
    "a_h1": {"pt": "Como uso IA", "en": "How I use AI", "fr": "Comment j’utilise l’IA", "es": "Cómo uso la IA"},
    "a_p1": {"pt": "Utilizo ferramentas de IA como apoio à pesquisa e ao desenvolvimento. Continuo responsável por compreender o código, testar o comportamento e corrigir os problemas encontrados.", "en": "I use AI tools to support research and development. I remain responsible for understanding the code, testing its behaviour and fixing issues I find.", "fr": "J’utilise des outils d’IA pour soutenir la recherche et le développement. Je reste responsable de comprendre le code, de tester son comportement et de corriger les problèmes.", "es": "Utilizo herramientas de IA como apoyo a la investigación y al desarrollo. Sigo siendo responsable de comprender el código, probar su comportamiento y corregir los problemas."},
    "a_h2": {"pt": "Em aprendizagem", "en": "Currently learning", "fr": "En cours d’apprentissage", "es": "Aprendiendo actualmente"},
    "a_p2": {"pt": "Estou a estudar Go e a reforçar fundamentos de programação, organização de código, bases de dados e desenvolvimento de aplicações.", "en": "I am learning Go and strengthening my foundations in programming, code organisation, databases and application development.", "fr": "J’apprends Go et je consolide mes bases en programmation, organisation du code, bases de données et développement d’applications.", "es": "Estoy aprendiendo Go y reforzando mis fundamentos de programación, organización del código, bases de datos y desarrollo de aplicaciones."},
    "g_h": {"pt": "Segurança e privacidade", "en": "Security and privacy", "fr": "Sécurité et confidentialité", "es": "Seguridad y privacidad"},
    "g_p": {"pt": "Levamos a segurança a sério em cada entrega.", "en": "We take security seriously in every delivery.", "fr": "Nous prenons la sécurité au sérieux à chaque livraison.", "es": "Nos tomamos la seguridad en serio en cada entrega."},
    "g1h": {"pt": "Segredos protegidos", "en": "Protected secrets", "fr": "Secrets protégés", "es": "Secretos protegidos"},
    "g1p": {"pt": "Tokens e chaves ficam fora do código, em variáveis de ambiente.", "en": "Tokens and keys stay out of the code, in environment variables.", "fr": "Les jetons et clés restent hors du code, dans des variables d'environnement.", "es": "Los tokens y claves quedan fuera del código, en variables de entorno."},
    "g2h": {"pt": "Permissões mínimas", "en": "Minimal permissions", "fr": "Permissions minimales", "es": "Permisos mínimos"},
    "g2p": {"pt": "Os bots recebem só as permissões de que realmente precisam.", "en": "Bots get only the permissions they really need.", "fr": "Les bots reçoivent uniquement les permissions dont ils ont réellement besoin.", "es": "Los bots reciben solo los permisos que realmente necesitan."},
    "g3h": {"pt": "Dependências atualizadas", "en": "Up-to-date dependencies", "fr": "Dépendances à jour", "es": "Dependencias actualizadas"},
    "g3p": {"pt": "Verificamos pacotes e vulnerabilidades conhecidas.", "en": "We check packages and known vulnerabilities.", "fr": "Nous vérifions les paquets et les vulnérabilités connues.", "es": "Comprobamos paquetes y vulnerabilidades conocidas."},
    "g4h": {"pt": "HTTPS sempre", "en": "Always HTTPS", "fr": "Toujours en HTTPS", "es": "Siempre HTTPS"},
    "g4p": {"pt": "Todos os sites são entregues com ligação segura.", "en": "All websites are delivered with a secure connection.", "fr": "Tous les sites sont livrés avec une connexion sécurisée.", "es": "Todos los sitios se entregan con conexión segura."},
    "n_legal": {"pt": "Informações legais", "en": "Legal information", "fr": "Mentions légales", "es": "Aviso legal"},
    "d_legal": {"pt": "Identificação do editor, política de privacidade e condições gerais.", "en": "Publisher identification, privacy policy and general terms.", "fr": "Identification de l'éditeur, politique de confidentialité et conditions générales.", "es": "Identificación del editor, política de privacidad y condiciones generales."},
    "f_legal": {"pt": "Legal e privacidade", "en": "Legal and privacy", "fr": "Mentions légales et confidentialité", "es": "Aviso legal y privacidad"},
    "l_id_h": {"pt": "Identificação", "en": "Identification", "fr": "Identification", "es": "Identificación"},
    "l_id_p": {"pt": "Este site é publicado por:", "en": "This website is published by:", "fr": "Ce site est édité par :", "es": "Este sitio web es publicado por:"},
    "lb_name": {"pt": "Nome ou denominação", "en": "Name or trade name", "fr": "Nom ou dénomination", "es": "Nombre o denominación"},
    "lb_form": {"pt": "Forma jurídica", "en": "Legal form", "fr": "Forme juridique", "es": "Forma jurídica"},
    "lb_addr": {"pt": "Morada", "en": "Address", "fr": "Adresse", "es": "Dirección"},
    "lb_bce": {"pt": "Número de empresa (BCE)", "en": "Company number (CBE)", "fr": "Numéro d'entreprise (BCE)", "es": "Número de empresa (BCE)"},
    "lb_vat": {"pt": "Número de IVA", "en": "VAT number", "fr": "Numéro de TVA", "es": "Número de IVA"},
    "lb_mail": {"pt": "E-mail", "en": "E-mail", "fr": "E-mail", "es": "E-mail"},
    "a_work": {"pt": "O que eu desenvolvo", "en": "What I build", "fr": "Ce que je développe", "es": "Qué desarrollo"},
    "a_stack": {"pt": "Tecnologias e linguagens", "en": "Technologies and languages", "fr": "Technologies et langages", "es": "Tecnologías y lenguajes"},
    "profile_contact": {"pt": "Entre em contato", "en": "Get in touch", "fr": "Prenez contact", "es": "Ponte en contacto"},
    "contact_intro": {"pt": "Conte o que você quer criar ou acompanhe meu trabalho nas redes.", "en": "Tell me what you want to build or follow my work online.", "fr": "Parlez-moi de votre projet ou suivez mon travail en ligne.", "es": "Cuéntame qué quieres crear o sigue mi trabajo en línea."},
    "contact_email": {"pt": "E-mail", "en": "Email", "fr": "E-mail", "es": "Correo electrónico"},
    "contact_discord_open": {"pt": "Conversar no Discord", "en": "Chat on Discord", "fr": "Échanger sur Discord", "es": "Hablar en Discord"},
    "contact_github_open": {"pt": "Ver perfil no GitHub", "en": "View GitHub profile", "fr": "Voir le profil GitHub", "es": "Ver perfil de GitHub"},
    "contact_linkedin_open": {"pt": "Ver perfil no LinkedIn", "en": "View LinkedIn profile", "fr": "Voir le profil LinkedIn", "es": "Ver perfil de LinkedIn"},
    "g_intro": {"pt": "Como protegemos os projetos, usamos dados e combinamos as condições de cada serviço.", "en": "How we protect projects, use data, and agree on the conditions of each service.", "fr": "Comment nous protégeons les projets, utilisons les données et convenons des conditions de chaque service.", "es": "Cómo protegemos los proyectos, usamos los datos y acordamos las condiciones de cada servicio."},
    "security_title": {"pt": "Segurança nos projetos", "en": "Project security", "fr": "Sécurité des projets", "es": "Seguridad de los proyectos"},
    "security_report": {"pt": "Comunicar uma falha de segurança", "en": "Report a security issue", "fr": "Signaler une faille de sécurité", "es": "Notificar un problema de seguridad"},
    "legal_navigation": {"pt": "Nesta página", "en": "On this page", "fr": "Sur cette page", "es": "En esta página"},
    "privacy_title": {"pt": "Privacidade", "en": "Privacy", "fr": "Confidentialité", "es": "Privacidad"},
    "privacy_operation": {"pt": "A Toman Store opera na Bélgica e atende em português, inglês, francês e espanhol.", "en": "Toman Store operates from Belgium and serves clients in Portuguese, English, French, and Spanish.", "fr": "Toman Store exerce son activité depuis la Belgique et accompagne ses clients en portugais, en anglais, en français et en espagnol.", "es": "Toman Store opera desde Bélgica y atiende en portugués, inglés, francés y español."},
    "legal_name": {"pt": "Responsável pelo tratamento", "en": "Data controller", "fr": "Responsable du traitement", "es": "Responsable del tratamiento"},
    "legal_address": {"pt": "Endereço comercial", "en": "Business address", "fr": "Adresse professionnelle", "es": "Domicilio comercial"},
    "legal_number": {"pt": "Número de empresa (BCE/KBO)", "en": "Enterprise number (BCE/KBO)", "fr": "Numéro d’entreprise (BCE/KBO)", "es": "Número de empresa (BCE/KBO)"},
    "legal_vat": {"pt": "Número de IVA", "en": "VAT number", "fr": "Numéro de TVA", "es": "Número de IVA"},
    "privacy_processing": {"pt": "Ao entrar em contato, você escolhe o que enviar. Usamos seus dados de contato e o conteúdo da mensagem para responder, preparar um orçamento a seu pedido e executar o serviço se for contratado. Conservamos as informações pelo tempo necessário ao atendimento e às obrigações legais aplicáveis.", "en": "When you contact us, you choose what to send. We use your contact details and message to reply, prepare a quote at your request, and carry out any agreed service. We keep the information for as long as needed to handle your request and meet applicable legal obligations.", "fr": "Quand vous nous contactez, vous choisissez les informations à transmettre. Nous utilisons vos coordonnées et votre message pour répondre, préparer un devis à votre demande et fournir le service convenu. Nous conservons ces informations le temps nécessaire au traitement de votre demande et au respect des obligations légales applicables.", "es": "Cuando nos contactas, tú decides qué enviar. Usamos tus datos de contacto y el contenido del mensaje para responder, preparar un presupuesto a petición tuya y prestar el servicio si lo contratas. Conservamos la información el tiempo necesario para atenderte y cumplir las obligaciones legales aplicables."},
    "privacy_links": {"pt": "Redes sociais e serviços de mensagens têm suas próprias políticas de privacidade quando você os acessa.", "en": "Social media and messaging services apply their own privacy policies when you visit them.", "fr": "Les réseaux sociaux et les services de messagerie appliquent leurs propres politiques de confidentialité lorsque vous y accédez.", "es": "Las redes sociales y los servicios de mensajería aplican sus propias políticas de privacidad cuando accedes a ellos."},
    "privacy_rights": {"pt": "Para exercer seus direitos sobre os dados, como acesso, correção ou exclusão quando cabível, use o nosso canal de contato. Você também pode apresentar uma reclamação à Autoridade de Proteção de Dados da Bélgica.", "en": "To exercise your data rights, such as access, correction, or deletion where applicable, use our contact channel. You can also file a complaint with the Belgian Data Protection Authority.", "fr": "Pour exercer vos droits sur vos données, comme l’accès, la rectification ou l’effacement le cas échéant, utilisez notre canal de contact. Vous pouvez aussi déposer une plainte auprès de l’Autorité de protection des données belge.", "es": "Para ejercer tus derechos sobre tus datos, como el acceso, la rectificación o la supresión cuando proceda, usa nuestro canal de contacto. También puedes presentar una reclamación ante la Autoridad de Protección de Datos de Bélgica."},
    "privacy_authority": {"pt": "Autoridade de Proteção de Dados da Bélgica", "en": "Belgian Data Protection Authority", "fr": "Autorité de protection des données belge", "es": "Autoridad de Protección de Datos de Bélgica"},
    "terms_title": {"pt": "Termos e condições", "en": "Terms and conditions", "fr": "Conditions générales", "es": "Términos y condiciones"},
    "terms_quote": {"pt": "O site apresenta serviços sob orçamento. O pedido de orçamento é gratuito e sem compromisso. A proposta escrita informa o escopo, o preço total, os impostos aplicáveis, o prazo e as condições de pagamento antes da contratação.", "en": "This site presents services available by quote. A quote is free and carries no obligation. Before you hire us, the written proposal sets out the scope, total price, applicable taxes, timeline, and payment terms.", "fr": "Ce site présente des prestations sur devis. La demande de devis est gratuite et sans engagement. Avant la conclusion du contrat, le devis écrit précise le périmètre, le prix total, les taxes applicables, les délais et les modalités de paiement.", "es": "El sitio presenta servicios bajo presupuesto. Solicitar un presupuesto es gratuito y sin compromiso. Antes de contratar, la propuesta escrita detalla el alcance, el precio total, los impuestos aplicables, el plazo y las condiciones de pago."},
    "terms_delivery": {"pt": "A proposta define os arquivos a entregar, licenças, direitos de uso e condições de suporte. Componentes de terceiros seguem suas próprias licenças.", "en": "The proposal defines deliverables, licenses, usage rights, and support terms. Third-party components remain subject to their own licenses.", "fr": "Le devis précise les fichiers livrés, les licences, les droits d’utilisation et les modalités d’assistance. Les composants tiers restent soumis à leurs propres licences.", "es": "La propuesta define los archivos que se entregarán, las licencias, los derechos de uso y las condiciones de soporte. Los componentes de terceros se rigen por sus propias licencias."},
    "terms_rights": {"pt": "Os direitos legais do consumidor, incluindo o direito de retratação quando aplicável, ficam preservados. A proposta informa as condições de cancelamento ou retratação pertinentes ao serviço contratado.", "en": "Statutory consumer rights, including the right of withdrawal where applicable, remain in effect. The proposal explains the cancellation or withdrawal terms relevant to the contracted service.", "fr": "Les droits légaux du consommateur, dont le droit de rétractation lorsqu’il s’applique, sont préservés. Le devis précise les conditions d’annulation ou de rétractation propres à la prestation.", "es": "Se respetan los derechos legales del consumidor, incluido el derecho de desistimiento cuando proceda. La propuesta indica las condiciones de cancelación o desistimiento aplicables al servicio contratado."},
    "footer_legal": {"pt": "Privacidade e termos", "en": "Privacy and terms", "fr": "Confidentialité et conditions", "es": "Privacidad y condiciones"},
    "cookie_settings": {"pt": "Preferências de cookies", "en": "Cookie preferences", "fr": "Préférences de cookies", "es": "Preferencias de cookies"},
    "cookie_title": {"pt": "Cookies e preferências", "en": "Cookies and preferences", "fr": "Cookies et préférences", "es": "Cookies y preferencias"},
    "cookie_note": {"pt": "Podemos lembrar tema e idioma entre visitas? Sua decisão fica em um cookie por até 180 dias.", "en": "May we remember your theme and language between visits? A cookie keeps your choice for up to 180 days.", "fr": "Pouvons-nous mémoriser le thème et la langue entre vos visites ? Un cookie conserve votre choix jusqu’à 180 jours.", "es": "¿Podemos recordar el tema y el idioma entre visitas? Una cookie guarda tu elección durante un máximo de 180 días."},
    "cookie_details": {"pt": "Como usamos o armazenamento", "en": "How we use browser storage", "fr": "Comment nous utilisons le stockage", "es": "Cómo usamos el almacenamiento"},
    "cookie_reject": {"pt": "Só essenciais", "en": "Essential only", "fr": "Essentiels seulement", "es": "Solo esenciales"},
    "cookie_accept": {"pt": "Permitir preferências", "en": "Allow preferences", "fr": "Autoriser les préférences", "es": "Permitir preferencias"},
    "cookie_policy_choice": {"pt": "O cookie toman-consent-v1 lembra sua escolha por até 180 dias. Nesta versão do site, não usamos cookies de publicidade ou analytics.", "en": "The toman-consent-v1 cookie remembers your choice for up to 180 days. This version of the site uses no advertising or analytics cookies.", "fr": "Le cookie toman-consent-v1 mémorise votre choix jusqu’à 180 jours. Cette version du site n’utilise aucun cookie publicitaire ni de mesure d’audience.", "es": "La cookie toman-consent-v1 guarda tu elección durante un máximo de 180 días. Esta versión del sitio no usa cookies de publicidad ni de análisis."},
    "cookie_policy_storage": {"pt": "Se você mudar o tema ou o idioma, o navegador lembra a escolha durante a sessão. Com sua autorização, a preferência fica no armazenamento local para próximas visitas.", "en": "If you change the theme or language, the browser remembers your choice during the session. With your permission, the browser saves it in local storage for future visits.", "fr": "Si vous changez le thème ou la langue, le navigateur mémorise votre choix durant la session. Avec votre accord, il l’enregistre dans le stockage local pour vos prochaines visites.", "es": "Si cambias el tema o el idioma, el navegador recuerda tu elección durante la sesión. Con tu permiso, la guarda en el almacenamiento local para próximas visitas."},
    "cookie_policy_change": {"pt": "Abra «Preferências de cookies» no rodapé para alterar sua escolha. Ao selecionar «Só essenciais», removemos do armazenamento local as preferências persistentes de tema e idioma.", "en": "Use “Cookie preferences” in the footer to change your choice. Selecting “Essential only” removes saved theme and language preferences from local storage.", "fr": "Ouvrez « Préférences de cookies » dans le pied de page pour modifier votre choix. En sélectionnant « Essentiels seulement », vous supprimez les préférences persistantes de thème et de langue du stockage local.", "es": "Abre «Preferencias de cookies» en el pie de página para cambiar tu elección. Al seleccionar «Solo esenciales», se eliminan del almacenamiento local las preferencias persistentes de tema e idioma."},
    "theme_light": {"pt": "Ativar modo claro", "en": "Switch to light mode", "fr": "Activer le mode clair", "es": "Activar modo claro"},
    "theme_dark": {"pt": "Ativar modo escuro", "en": "Switch to dark mode", "fr": "Activer le mode sombre", "es": "Activar modo oscuro"},
    "language_picker": {"pt": "Idioma", "en": "Language", "fr": "Langue", "es": "Idioma"},
    "process_title": {"pt":"Do pedido à entrega","en":"From request to delivery","fr":"De la demande à la livraison","es":"De la solicitud a la entrega"},
    "process_play": {"pt":"Ver o processo","en":"Play the process","fr":"Voir le processus","es":"Ver el proceso"},
    "process_replay": {"pt":"Rever o processo","en":"Replay the process","fr":"Revoir le processus","es":"Volver a ver el proceso"},
    "process_pause": {"pt":"Pausar","en":"Pause","fr":"Mettre en pause","es":"Pausar"},
    "process_continue": {"pt":"Continuar","en":"Resume","fr":"Reprendre","es":"Continuar"},
    "scene_brief": {"pt":"Seu pedido chega","en":"Your request arrives","fr":"Votre demande arrive","es":"Recibimos tu solicitud"},
    "scene_brief_text": {"pt":"Alinhamos o que você quer construir e combinamos o escopo.","en":"We discuss what you want to build and agree on the scope.","fr":"Nous discutons de votre projet et définissons ensemble son périmètre.","es":"Hablamos de lo que quieres crear y acordamos el alcance."},
    "scene_build": {"pt":"A ideia vira código","en":"The idea becomes code","fr":"L’idée devient du code","es":"La idea se convierte en código"},
    "scene_build_text": {"pt":"Construímos a primeira versão e revisamos o código.","en":"We build the first version and review the code.","fr":"Nous créons la première version et relisons le code.","es":"Construimos la primera versión y revisamos el código."},
    "scene_test": {"pt":"Testamos e validamos","en":"We test and validate","fr":"Nous testons et validons","es":"Probamos y validamos"},
    "scene_test_text": {"pt":"Conferimos os fluxos principais antes de fechar a entrega.","en":"We check the main flows before final delivery.","fr":"Nous vérifions les principaux parcours avant la livraison.","es":"Comprobamos los flujos principales antes de cerrar la entrega."},
    "scene_delivery": {"pt":"Projeto em suas mãos","en":"The project is yours","fr":"Le projet est entre vos mains","es":"El proyecto en tus manos"},
    "scene_delivery_text": {"pt":"Você recebe os arquivos combinados, instruções e suporte inicial.","en":"You receive the agreed files, instructions, and initial support.","fr":"Vous recevez les fichiers convenus, des instructions et une assistance initiale.","es":"Recibes los archivos acordados, instrucciones y soporte inicial."},
    "skills_title": {"pt":"Competências","en":"Skills","fr":"Compétences","es":"Competencias"},
    "shop_categories": {"pt":"Categorias da loja","en":"Shop categories","fr":"Catégories de la boutique","es":"Categorías de la tienda"},
    "shop_discord": {"pt":"Discord","en":"Discord","fr":"Discord","es":"Discord"},
    "shop_web": {"pt":"Sites e apps","en":"Websites and apps","fr":"Sites et applications","es":"Sitios y aplicaciones"},
    "shop_about_discord": {"pt":"Bots, Rich Presence e painéis para o seu servidor.","en":"Bots, Rich Presence, and panels for your server.","fr":"Des bots, des profils Rich Presence et des panneaux pour votre serveur.","es":"Bots, Rich Presence y paneles para tu servidor."},
    "shop_about_web": {"pt":"Sites responsivos e aplicativos sob medida.","en":"Responsive websites and custom apps.","fr":"Des sites responsives et des applications sur mesure.","es":"Sitios adaptables y aplicaciones a medida."},
    "shop_about_jogos": {"pt":"Protótipos e jogos para web ou desktop.","en":"Prototypes and games for web or desktop.","fr":"Des prototypes et des jeux pour le web ou les ordinateurs.","es":"Prototipos y juegos para web o escritorio."},
    "shop_demo": {"pt":"Demonstração ilustrativa","en":"Illustrative demo","fr":"Démonstration illustrative","es":"Demostración ilustrativa"},
    "shop_demo_command": {"pt":"Comando de boas-vindas","en":"Welcome command","fr":"Commande de bienvenue","es":"Comando de bienvenida"},
    "demo_run": {"pt":"Executar","en":"Run","fr":"Exécuter","es":"Ejecutar"},
    "demo_discord_answer": {"pt":"Bem-vindo! Seu acesso ao servidor está pronto.","en":"Welcome! Your server access is ready.","fr":"Bienvenue ! Votre accès au serveur est prêt.","es":"¡Bienvenido! Ya puedes acceder al servidor."},
    "demo_mobile": {"pt":"Ver no celular","en":"View on mobile","fr":"Voir sur mobile","es":"Ver en el móvil"},
    "demo_desktop": {"pt":"Ver no desktop","en":"View on desktop","fr":"Voir sur ordinateur","es":"Ver en escritorio"},
    "demo_jump": {"pt":"Pular","en":"Jump","fr":"Sauter","es":"Saltar"},
    "demo_point": {"pt":"+1 ponto","en":"+1 point","fr":"+1 point","es":"+1 punto"},
    "home_headline": {"pt":"Desenvolvimento de software","en":"Software development","fr":"Développement logiciel","es":"Desarrollo de software"},
    "home_headline_accent": {"pt":"com projetos práticos.","en":"through practical projects.","fr":"par des projets pratiques.","es":"con proyectos prácticos."},
    "home_intro": {"pt":"A Toman Store é o meu espaço de desenvolvimento: aqui apresento projetos pessoais, bots para Discord e aplicações. Trabalho com Python, C#/.NET, tecnologias web, PHP e MySQL, e estou a aprender Go.","en":"Toman Store is my development space: a place to present personal projects, Discord bots and applications. I work with Python, C#/.NET, web technologies, PHP and MySQL, and I am learning Go.","fr":"Toman Store est mon espace de développement : j’y présente des projets personnels, des bots Discord et des applications. Je travaille avec Python, C#/.NET, les technologies web, PHP et MySQL, et j’apprends Go.","es":"Toman Store es mi espacio de desarrollo: aquí presento proyectos personales, bots para Discord y aplicaciones. Trabajo con Python, C#/.NET, tecnologías web, PHP y MySQL, y estoy aprendiendo Go."},
    "home_explore": {"pt":"Sobre mim","en":"About me","fr":"À propos","es":"Sobre mí"},
    "home_demo_channel": {"pt":"boas-vindas","en":"welcome","fr":"bienvenue","es":"bienvenida"},
    "home_solutions": {"pt":"Áreas que exploro","en":"Areas I explore","fr":"Domaines que j’explore","es":"Áreas que exploro"},
    "home_process_link": {"pt":"Ver a demonstração","en":"Watch the walkthrough","fr":"Voir la démonstration","es":"Ver la demostración"},
    "home_about_link": {"pt":"Conhecer o perfil","en":"Meet the developer","fr":"Rencontrer le développeur","es":"Conocer al desarrollador"},
    "skill_tech": {"pt":"Tecnologias","en":"Technologies","fr":"Technologies","es":"Tecnologías"},
    "skill_method": {"pt":"Método de trabalho","en":"How we work","fr":"Méthode de travail","es":"Método de trabajo"},
  };
  var LANGS = ["pt", "en", "es", "fr"];
  var flags = { pt: "br", en: "us", es: "es", fr: "fr" };

  function initial() {
    var saved = window.tomanPreferences.get("lang");
    if (LANGS.includes(saved)) return saved;
    var browserLanguage = (navigator.language || "pt").slice(0, 2);
    return LANGS.includes(browserLanguage) ? browserLanguage : "pt";
  }

  window.tomanTranslate = function (key) {
    return T[key]?.[document.documentElement.lang] ?? key;
  };

  function apply(lang) {
    document.documentElement.lang = lang;
    document.querySelectorAll("[data-i18n]").forEach(function (element) {
      element.textContent = window.tomanTranslate(element.dataset.i18n);
    });
    var page = document.body.dataset.page;
    document.title = window.tomanTranslate(page === "sec" ? "g_h" : "n_" + page) + " | Toman Store";
    var meta = document.querySelector('meta[name="description"]');
    if (meta) meta.content = window.tomanTranslate("d_" + page);
    select.value = lang;
    var pickerLabel = window.tomanTranslate("language_picker");
    select.setAttribute("aria-label", pickerLabel);
    summary.setAttribute("aria-label", pickerLabel + " · " + select.selectedOptions[0].textContent);
    summary.querySelector("img").src = "assets/flags/" + flags[lang] + ".svg";
    summary.querySelector("span").textContent = lang.toUpperCase();
    options.forEach(function (option) {
      option.setAttribute("aria-pressed", String(option.value === lang));
    });
  }

  var select = document.getElementById("lang");
  var picker = document.createElement("details");
  picker.className = "language-picker";
  picker.innerHTML = '<summary><img width="22" height="16" alt=""><span></span></summary><div class="language-options"></div>';
  var summary = picker.querySelector("summary");
  var list = picker.querySelector(".language-options");
  var options = LANGS.map(function (lang) {
    var option = document.createElement("button");
    option.type = "button";
    option.value = lang;
    option.setAttribute("aria-label", select.querySelector('[value="' + lang + '"]').textContent);
    option.innerHTML = '<img src="assets/flags/' + flags[lang] + '.svg" width="22" height="16" alt="" loading="lazy"><span>' + lang.toUpperCase() + '</span>';
    option.addEventListener("click", function () {
      select.value = lang;
      select.dispatchEvent(new Event("change", { bubbles: true }));
      picker.open = false;
      summary.focus();
    });
    list.append(option);
    return option;
  });
  select.before(picker);
  select.hidden = true;
  document.addEventListener("pointerdown", function (event) {
    if (!picker.contains(event.target)) picker.open = false;
  });
  picker.addEventListener("keydown", function (event) {
    if (event.key === "Escape" && picker.open) {
      event.preventDefault();
      picker.open = false;
      summary.focus();
    }
  });
  select.addEventListener("change", function () {
    window.tomanPreferences.set("lang", select.value);
    apply(select.value);
  });
  apply(initial());
})();
