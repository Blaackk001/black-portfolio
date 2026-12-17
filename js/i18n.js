(function () {
  var T = {
    "n_home": {"pt": "Início", "en": "Home", "fr": "Accueil", "es": "Inicio"},
    "n_projects": {"pt": "Projetos", "en": "Projects", "fr": "Projets", "es": "Proyectos"},
    "d_projects": {"pt": "Projetos pessoais de desenvolvimento de software, bots para Discord e aplicações.", "en": "Personal software development projects, Discord bots and applications.", "fr": "Projets personnels de développement logiciel, bots Discord et applications.", "es": "Proyectos personales de desarrollo de software, bots de Discord y aplicaciones."},
    "profile_role": {"pt": "Estudante de informática · Desenvolvimento de software", "en": "IT student · Software development", "fr": "Étudiant en informatique · Développement logiciel", "es": "Estudiante de informática · Desarrollo de software"},
    "skill_learning": {"pt": "Em aprendizagem", "en": "Learning", "fr": "En apprentissage", "es": "En aprendizaje"},
    "p_h": {"pt": "Projetos e experiências", "en": "Projects and experience", "fr": "Projets et expériences", "es": "Proyectos y experiencia"},
    "p_lead": {"pt": "Aqui ficam alguns projetos em que tenho trabalhado. Uns estão mais completos; outros ainda são experiências que quero continuar a melhorar.", "en": "Here are a few projects I have been working on. Some are more complete; others are experiments I still want to improve.", "fr": "Voici quelques projets sur lesquels j’ai travaillé. Certains sont plus aboutis ; d’autres sont encore des essais que je souhaite améliorer.", "es": "Aquí tienes algunos proyectos en los que he estado trabajando. Algunos están más avanzados; otros siguen siendo pruebas que quiero mejorar."},
    "p_personal": {"pt": "Projeto pessoal", "en": "Personal project", "fr": "Projet personnel", "es": "Proyecto personal"},
    "p_prototype": {"pt": "Protótipo", "en": "Prototype", "fr": "Prototype", "es": "Prototipo"},
    "p_kaity_type": {"pt": "Bot para Discord", "en": "Discord bot", "fr": "Bot Discord", "es": "Bot para Discord"},
    "p_kaity_title": {"pt": "Kaity — bot de comunidade", "en": "Kaity — community bot", "fr": "Kaity — bot communautaire", "es": "Kaity — bot de comunidad"},
    "p_kaity_desc": {"pt": "A Kaity é um bot de Discord que fui desenvolvendo para experimentar ferramentas de comunidade. Tem níveis por mensagens e atividade de voz, cartões gráficos e comandos de moderação.", "en": "Kaity is a Discord bot I have been developing to explore community tools. It includes message and voice activity levels, graphical cards and moderation commands.", "fr": "Kaity est un bot Discord que je développe pour explorer des outils communautaires. Il propose des niveaux liés aux messages et à l’activité vocale, des cartes graphiques et des commandes de modération.", "es": "Kaity es un bot de Discord que he ido desarrollando para probar herramientas de comunidad. Incluye niveles por mensajes y actividad de voz, tarjetas gráficas y comandos de moderación."},
    "p_lyra_type": {"pt": "Aplicação desktop", "en": "Desktop application", "fr": "Application de bureau", "es": "Aplicación de escritorio"},
    "p_lyra_title": {"pt": "Toman Store — Discord Rich Presence", "en": "Toman Store — Discord Rich Presence", "fr": "Toman Store — Discord Rich Presence", "es": "Toman Store — Discord Rich Presence"},
    "p_lyra_desc": {"pt": "Neste projeto experimento C#/.NET 8 e a comunicação local com o Discord. A aplicação atualiza o Rich Presence, alterna imagens e tenta voltar a ligar-se quando a conexão falha.", "en": "In this project I am experimenting with C#/.NET 8 and local communication with Discord. The app updates Rich Presence, rotates images and tries to reconnect if the connection drops.", "fr": "Dans ce projet, j’expérimente C#/.NET 8 et la communication locale avec Discord. L’application met à jour le Rich Presence, fait défiler des images et tente de se reconnecter en cas de coupure.", "es": "En este proyecto experimento con C#/.NET 8 y la comunicación local con Discord. La aplicación actualiza Rich Presence, cambia las imágenes e intenta reconectarse si se pierde la conexión."},
    "p_lyra_note": {"pt": "A apresentação do tipo de atividade pode variar consoante a versão do cliente Discord.", "en": "The displayed activity type may vary depending on the Discord client version.", "fr": "Le type d’activité affiché peut varier selon la version du client Discord.", "es": "El tipo de actividad mostrado puede variar según la versión del cliente de Discord."},
    "p_nexora_type": {"pt": "Website multilíngue", "en": "Multilingual website", "fr": "Site web multilingue", "es": "Sitio web multilingüe"},
    "p_nexora_title": {"pt": "Nexora Studio — site institucional", "en": "Nexora Studio — company website", "fr": "Nexora Studio — site institutionnel", "es": "Nexora Studio — sitio institucional"},
    "p_nexora_desc": {"pt": "Um protótipo de site com várias páginas. Usei-o para praticar navegação, organização de conteúdo e traduções em português, inglês, francês e espanhol.", "en": "A multi-page website prototype. I used it to practise navigation, content organisation and translations in Portuguese, English, French and Spanish.", "fr": "Un prototype de site composé de plusieurs pages. Je l’ai utilisé pour pratiquer la navigation, l’organisation du contenu et les traductions en portugais, anglais, français et espagnol.", "es": "Un prototipo de sitio con varias páginas. Lo utilicé para practicar la navegación, la organización del contenido y las traducciones al portugués, inglés, francés y español."},
    "p_tags": {"pt": "Tecnologias", "en": "Technologies", "fr": "Technologies", "es": "Tecnologías"},
    "p_note": {"pt": "Este portfólio ainda está a crescer. Alguns projetos são protótipos e podem mudar; prefiro mostrar o que já existe e deixar claro o que ainda falta fazer.", "en": "This portfolio is still growing. Some projects are prototypes and may change; I would rather show what exists and be clear about what still needs work.", "fr": "Ce portfolio évolue encore. Certains projets sont des prototypes et peuvent changer ; je préfère montrer ce qui existe déjà et préciser ce qu’il reste à faire.", "es": "Este portafolio todavía está creciendo. Algunos proyectos son prototipos y pueden cambiar; prefiero mostrar lo que ya existe y aclarar lo que aún falta."},
    "home_projects": {"pt": "Ver projetos", "en": "View projects", "fr": "Voir les projets", "es": "Ver proyectos"},
    "home_area_discord": {"pt": "Bots de Discord", "en": "Discord bots", "fr": "Bots Discord", "es": "Bots de Discord"},
    "home_area_discord_desc": {"pt": "Bots de comunidade, níveis, comandos e moderação.", "en": "Community bots, levels, commands and moderation.", "fr": "Bots communautaires, niveaux, commandes et modération.", "es": "Bots de comunidad, niveles, comandos y moderación."},
    "home_area_web": {"pt": "Desenvolvimento web", "en": "Web development", "fr": "Développement web", "es": "Desarrollo web"},
    "home_area_web_desc": {"pt": "Sites, interfaces e páginas com vários idiomas.", "en": "Websites, interfaces and multilingual pages.", "fr": "Sites, interfaces et pages multilingues.", "es": "Sitios, interfaces y páginas multilingües."},
    "home_area_desktop": {"pt": "Aplicações desktop", "en": "Desktop applications", "fr": "Applications de bureau", "es": "Aplicaciones de escritorio"},
    "home_area_desktop_desc": {"pt": "Ferramentas para Windows e integrações com aplicações.", "en": "Windows tools and application integrations.", "fr": "Outils Windows et intégrations d’applications.", "es": "Herramientas para Windows e integraciones de aplicaciones."},
    "n_shop": {"pt": "Ideias", "en": "Ideas", "fr": "Idées", "es": "Ideas"},
    "n_serv": {"pt": "Como trabalho", "en": "How I work", "fr": "Ma façon de travailler", "es": "Cómo trabajo"},
    "n_about": {"pt": "Sobre", "en": "About", "fr": "À propos", "es": "Acerca de"},
    "n_sec": {"pt": "Segurança", "en": "Security", "fr": "Sécurité", "es": "Seguridad"},
    "n_contact": {"pt": "Contato", "en": "Contact", "fr": "Contact", "es": "Contacto"},
    "d_home": {"pt": "O meu espaço pessoal para mostrar projetos de programação, experiências web, bots para Discord e aplicações.", "en": "My personal space for sharing coding projects, web experiments, Discord bots and applications.", "fr": "Mon espace personnel pour présenter des projets de programmation, des essais web, des bots Discord et des applications.", "es": "Mi espacio personal para compartir proyectos de programación, experimentos web, bots de Discord y aplicaciones."},
    "d_shop": {"pt": "Algumas ideias e áreas que gosto de explorar: sites, aplicações, bots e pequenos jogos.", "en": "A few ideas and areas I enjoy exploring: websites, apps, bots and small games.", "fr": "Quelques idées et domaines que j’aime explorer : sites web, applications, bots et petits jeux.", "es": "Algunas ideas y áreas que me gusta explorar: sitios web, aplicaciones, bots y pequeños juegos."},
    "d_serv": {"pt": "Um olhar sobre as tecnologias que estou a aprender e a forma como costumo organizar um projeto.", "en": "A look at the technologies I am learning and how I usually approach a project.", "fr": "Un aperçu des technologies que j’apprends et de ma manière d’aborder un projet.", "es": "Un vistazo a las tecnologías que estoy aprendiendo y a cómo suelo organizar un proyecto."},
    "d_about": {"pt": "Um pouco sobre mim, os projetos que gosto de fazer e aquilo que estou a aprender.", "en": "A little about me, the projects I enjoy building and what I am learning.", "fr": "Quelques mots sur moi, les projets que j’aime créer et ce que j’apprends.", "es": "Un poco sobre mí, los proyectos que me gusta crear y lo que estoy aprendiendo."},
    "d_sec": {"pt": "Como protegemos segredos, permissões e dependências em cada entrega.", "en": "How we protect secrets, permissions and dependencies in every delivery.", "fr": "Comment nous protégeons les secrets, les permissions et les dépendances à chaque livraison.", "es": "Cómo protegemos secretos, permisos y dependencias en cada entrega."},
    "d_contact": {"pt": "Queres falar sobre um projeto, trocar ideias ou dar uma sugestão? Encontra-me por aqui.", "en": "Want to talk about a project, exchange ideas or share a suggestion? You can reach me here.", "fr": "Envie de parler d’un projet, d’échanger des idées ou de faire une suggestion ? Retrouvez-moi ici.", "es": "¿Quieres hablar de un proyecto, intercambiar ideas o compartir una sugerencia? Puedes encontrarme aquí."},
    "c_games": {"pt": "Jogos", "en": "Games", "fr": "Jeux", "es": "Juegos"},
    "b_shop": {"pt": "Ver ideias", "en": "Explore ideas", "fr": "Voir les idées", "es": "Ver ideas"},
    "b_quote": {"pt": "Falar comigo", "en": "Get in touch", "fr": "Me contacter", "es": "Hablar conmigo"},
    "v1h": {"pt": "Aprender fazendo", "en": "Learning by doing", "fr": "Apprendre en pratiquant", "es": "Aprender haciendo"},
    "v1p": {"pt": "Cada projeto ensina-me alguma coisa. Nem tudo funciona à primeira, e muitas vezes é aí que aprendo mais.", "en": "Every project teaches me something. Things do not always work on the first try, and that is often when I learn the most.", "fr": "Chaque projet m’apprend quelque chose. Tout ne fonctionne pas du premier coup, et c’est souvent là que j’apprends le plus.", "es": "Cada proyecto me enseña algo. No todo funciona a la primera y, muchas veces, es cuando más aprendo."},
    "v2h": {"pt": "Curiosidade antes da pressa", "en": "Curiosity over rushing", "fr": "La curiosité avant la précipitation", "es": "Curiosidad antes que prisa"},
    "v2p": {"pt": "Gosto de perceber como as coisas funcionam, experimentar soluções e voltar atrás quando encontro uma maneira melhor.", "en": "I like understanding how things work, trying different solutions and going back when I find a better way.", "fr": "J’aime comprendre comment les choses fonctionnent, essayer différentes solutions et revenir en arrière quand je trouve mieux.", "es": "Me gusta entender cómo funcionan las cosas, probar distintas soluciones y volver atrás cuando encuentro una mejor."},
    "v3h": {"pt": "Atenção aos detalhes", "en": "Attention to details", "fr": "Attention aux détails", "es": "Atención a los detalles"},
    "v3p": {"pt": "Tento manter o código organizado, testar o que construo e ser honesto sobre o que ainda está por acabar.", "en": "I try to keep the code organised, test what I build and be honest about what is not finished yet.", "fr": "J’essaie de garder un code organisé, de tester ce que je crée et d’être honnête sur ce qui reste à terminer.", "es": "Intento mantener el código organizado, probar lo que construyo y ser sincero sobre lo que todavía está pendiente."},
    "shop_p": {"pt": "Estas são algumas coisas que gosto de explorar ou que gostaria de desenvolver melhor. Não é um catálogo fechado — as ideias vão mudando à medida que aprendo.", "en": "These are a few things I enjoy exploring or would like to develop further. This is not a fixed catalogue — ideas change as I learn.", "fr": "Voici quelques domaines que j’aime explorer ou que j’aimerais approfondir. Ce n’est pas un catalogue figé : les idées évoluent avec mes apprentissages.", "es": "Estas son algunas cosas que me gusta explorar o que me gustaría desarrollar mejor. No es un catálogo cerrado: las ideas cambian mientras aprendo."},
    "price": {"pt": "Ideia para explorar", "en": "An idea to explore", "fr": "Une idée à explorer", "es": "Una idea por explorar"},
    "order": {"pt": "Conversar", "en": "Discuss", "fr": "En parler", "es": "Conversar"},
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
    "s_h": {"pt": "Como trabalho", "en": "How I work", "fr": "Ma façon de travailler", "es": "Cómo trabajo"},
    "sk1": {"pt": "Design de interface", "en": "Interface design", "fr": "Design d'interface", "es": "Diseño de interfaces"},
    "sk2": {"pt": "Testes e revisão", "en": "Testing and review", "fr": "Tests et relecture", "es": "Pruebas y revisión"},
    "sk3": {"pt": "Segurança básica", "en": "Basic security", "fr": "Sécurité de base", "es": "Seguridad básica"},
    "sk4": {"pt": "Pesquisa e aprendizagem", "en": "Research and learning", "fr": "Recherche et apprentissage", "es": "Investigación y aprendizaje"},
    "t1h": {"pt": "1. Conversa", "en": "1. Chat", "fr": "1. Discussion", "es": "1. Conversación"},
    "t1p": {"pt": "Primeiro tento perceber o objetivo, para quem é o projeto e o que realmente precisa de funcionar.", "en": "First I try to understand the goal, who the project is for and what actually needs to work.", "fr": "Je commence par comprendre l’objectif, à qui le projet s’adresse et ce qui doit vraiment fonctionner.", "es": "Primero intento entender el objetivo, para quién es el proyecto y qué debe funcionar de verdad."},
    "t2h": {"pt": "2. Criação", "en": "2. Building", "fr": "2. Création", "es": "2. Creación"},
    "t2p": {"pt": "Faço uma primeira versão, experimento soluções e vou ajustando. Quando ajuda, também recorro a ferramentas de apoio, incluindo IA.", "en": "I build a first version, try out solutions and make adjustments. When useful, I also use support tools, including AI.", "fr": "Je crée une première version, j’essaie des solutions et je fais des ajustements. Si cela m’aide, j’utilise aussi des outils d’assistance, notamment l’IA.", "es": "Hago una primera versión, pruebo soluciones y voy ajustando. Cuando me ayuda, también recurro a herramientas de apoyo, incluida la IA."},
    "t3h": {"pt": "3. Testes", "en": "3. Testing", "fr": "3. Tests", "es": "3. Pruebas"},
    "t3p": {"pt": "Testo o que consegui implementar e anoto os problemas que ainda precisam de atenção.", "en": "I test what I have managed to build and note the issues that still need attention.", "fr": "Je teste ce que j’ai réussi à mettre en place et je note les problèmes qui restent à résoudre.", "es": "Pruebo lo que he conseguido implementar y apunto los problemas que todavía necesitan atención."},
    "t4h": {"pt": "4. Entrega", "en": "4. Delivery", "fr": "4. Livraison", "es": "4. Entrega"},
    "t4p": {"pt": "Organizo os ficheiros e explico o que já está a funcionar e o que ainda pode ser melhorado.", "en": "I organise the files and explain what is working and what could still be improved.", "fr": "J’organise les fichiers et j’explique ce qui fonctionne déjà et ce qui pourrait encore être amélioré.", "es": "Organizo los archivos y explico qué funciona y qué todavía se puede mejorar."},
    "a_h": {"pt": "Sobre mim", "en": "About me", "fr": "À propos de moi", "es": "Sobre mí"},
    "a_txt": {"pt": "Sou estudante de desenvolvimento de software. Aprendo sobretudo a fazer: começo com uma ideia, tento transformá-la num projeto e vou resolvendo os problemas que aparecem pelo caminho. Tenho praticado Python, C#/.NET, HTML, CSS, JavaScript, PHP e MySQL. Neste momento, estou também a estudar Go.", "en": "I am a software development student. I learn mostly by building: I start with an idea, try to turn it into a project and work through the problems that come up. I have been practising Python, C#/.NET, HTML, CSS, JavaScript, PHP and MySQL. I am also learning Go.", "fr": "Je suis étudiant en développement logiciel. J’apprends surtout en pratiquant : je pars d’une idée, j’essaie d’en faire un projet et je résous les problèmes qui apparaissent en chemin. Je pratique Python, C#/.NET, HTML, CSS, JavaScript, PHP et MySQL. J’apprends aussi Go en ce moment.", "es": "Soy estudiante de desarrollo de software. Aprendo sobre todo creando: parto de una idea, intento convertirla en un proyecto y voy resolviendo los problemas que aparecen. He estado practicando Python, C#/.NET, HTML, CSS, JavaScript, PHP y MySQL. También estoy aprendiendo Go."},
    "a_h1": {"pt": "Ferramentas que também uso", "en": "Tools I also use", "fr": "Les outils que j’utilise aussi", "es": "Herramientas que también uso"},
    "a_p1": {"pt": "Às vezes uso ferramentas de IA para esclarecer dúvidas, explorar alternativas ou perceber um erro. Não assumo que a primeira resposta está certa: tento compreender a sugestão, testar e adaptar o que fizer sentido.", "en": "Sometimes I use AI tools to clarify questions, explore alternatives or understand an error. I do not assume the first answer is right: I try to understand the suggestion, test it and adapt what makes sense.", "fr": "Il m’arrive d’utiliser des outils d’IA pour éclaircir une question, explorer des alternatives ou comprendre une erreur. Je ne considère pas la première réponse comme forcément correcte : j’essaie de comprendre, de tester et d’adapter ce qui est pertinent.", "es": "A veces uso herramientas de IA para aclarar dudas, explorar alternativas o entender un error. No doy por correcta la primera respuesta: intento comprender la sugerencia, probarla y adaptar lo que tenga sentido."},
    "a_h2": {"pt": "O que quero aprender a seguir", "en": "What I want to learn next", "fr": "Ce que je veux apprendre ensuite", "es": "Lo que quiero aprender después"},
    "a_p2": {"pt": "Estou a estudar Go e quero ganhar mais prática com fundamentos de programação, bases de dados e estruturação de aplicações. Ainda tenho muito para aprender — e é isso que me faz continuar a experimentar.", "en": "I am studying Go and want more practice with programming fundamentals, databases and application structure. I still have a lot to learn, and that is what keeps me experimenting.", "fr": "J’étudie Go et je veux gagner en pratique sur les bases de la programmation, les bases de données et la structure des applications. J’ai encore beaucoup à apprendre, et c’est ce qui me donne envie de continuer à expérimenter.", "es": "Estoy estudiando Go y quiero practicar más los fundamentos de programación, las bases de datos y la estructura de aplicaciones. Todavía tengo mucho que aprender, y eso es lo que me anima a seguir experimentando."},
    "g_h": {"pt": "Segurança e privacidade", "en": "Security and privacy", "fr": "Sécurité et confidentialité", "es": "Seguridad y privacidad"},
    "g_p": {"pt": "Alguns cuidados que procuro ter nos meus projetos, especialmente quando envolvem contas, dados ou serviços externos.", "en": "A few things I try to keep in mind in my projects, especially when accounts, data or external services are involved.", "fr": "Quelques précautions que j’essaie de prendre dans mes projets, surtout lorsqu’ils impliquent des comptes, des données ou des services externes.", "es": "Algunas precauciones que intento tener en cuenta en mis proyectos, especialmente cuando intervienen cuentas, datos o servicios externos."},
    "g1h": {"pt": "Não partilhar credenciais", "en": "Keep credentials private", "fr": "Garder les identifiants privés", "es": "No compartir credenciales"},
    "g1p": {"pt": "Tokens e chaves não devem ser publicados no código nem enviados em capturas de ecrã.", "en": "Tokens and keys should not be published in code or shared in screenshots.", "fr": "Les jetons et les clés ne doivent pas être publiés dans le code ni partagés en capture d’écran.", "es": "Los tokens y las claves no deben publicarse en el código ni compartirse en capturas de pantalla."},
    "g2h": {"pt": "Permissões com cuidado", "en": "Careful permissions", "fr": "Des permissions réfléchies", "es": "Permisos con cuidado"},
    "g2p": {"pt": "Quando configuro um bot, tento dar-lhe apenas as permissões de que precisa para funcionar.", "en": "When I configure a bot, I try to give it only the permissions it needs to work.", "fr": "Quand je configure un bot, j’essaie de lui donner uniquement les permissions nécessaires.", "es": "Cuando configuro un bot, intento darle solo los permisos que necesita para funcionar."},
    "g3h": {"pt": "Rever dependências", "en": "Review dependencies", "fr": "Vérifier les dépendances", "es": "Revisar dependencias"},
    "g3p": {"pt": "Procuro perceber que bibliotecas o projeto utiliza e atualizar o que for necessário.", "en": "I try to understand which libraries a project uses and update them when needed.", "fr": "J’essaie de comprendre quelles bibliothèques utilise le projet et de les mettre à jour si nécessaire.", "es": "Intento entender qué bibliotecas utiliza el proyecto y actualizarlas cuando hace falta."},
    "g4h": {"pt": "Ligação segura", "en": "Secure connection", "fr": "Connexion sécurisée", "es": "Conexión segura"},
    "g4p": {"pt": "Quando publico um site, procuro confirmar que está acessível por HTTPS.", "en": "When I publish a website, I try to check that it is available over HTTPS.", "fr": "Quand je publie un site, je vérifie qu’il est accessible en HTTPS.", "es": "Cuando publico un sitio, intento comprobar que esté disponible mediante HTTPS."},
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
    "a_work": {"pt": "O que tenho feito", "en": "What I have been working on", "fr": "Ce que j’ai réalisé", "es": "En qué he estado trabajando"},
    "a_stack": {"pt": "Tecnologias que tenho praticado", "en": "Technologies I have been practising", "fr": "Technologies que j’ai pratiquées", "es": "Tecnologías que he estado practicando"},
    "profile_contact": {"pt": "Entre em contato", "en": "Get in touch", "fr": "Prenez contact", "es": "Ponte en contacto"},
    "contact_role": {"pt": "Estudante de informática · Projetos pessoais", "en": "IT student · Personal projects", "fr": "Étudiant en informatique · Projets personnels", "es": "Estudiante de informática · Proyectos personales"},
    "contact_intro": {"pt": "Se quiseres falar sobre algum projeto, trocar uma ideia ou simplesmente dizer olá, podes encontrar-me por aqui.", "en": "If you want to talk about a project, exchange an idea or simply say hello, you can reach me here.", "fr": "Pour parler d’un projet, échanger une idée ou simplement dire bonjour, tu peux me retrouver ici.", "es": "Si quieres hablar de algún proyecto, intercambiar una idea o simplemente saludar, puedes encontrarme aquí."},
    "contact_email": {"pt": "E-mail", "en": "Email", "fr": "E-mail", "es": "Correo electrónico"},
    "contact_discord_open": {"pt": "Conversar no Discord", "en": "Chat on Discord", "fr": "Échanger sur Discord", "es": "Hablar en Discord"},
    "contact_github_open": {"pt": "Ver perfil no GitHub", "en": "View GitHub profile", "fr": "Voir le profil GitHub", "es": "Ver perfil de GitHub"},
    "contact_linkedin_open": {"pt": "Ver perfil no LinkedIn", "en": "View LinkedIn profile", "fr": "Voir le profil LinkedIn", "es": "Ver perfil de LinkedIn"},
    "g_intro": {"pt": "Como protegemos os projetos, usamos dados e combinamos as condições de cada serviço.", "en": "How we protect projects, use data, and agree on the conditions of each service.", "fr": "Comment nous protégeons les projets, utilisons les données et convenons des conditions de chaque service.", "es": "Cómo protegemos los proyectos, usamos los datos y acordamos las condiciones de cada servicio."},
    "security_title": {"pt": "Segurança nos projetos", "en": "Project security", "fr": "Sécurité des projets", "es": "Seguridad de los proyectos"},
    "security_report": {"pt": "Comunicar uma falha de segurança", "en": "Report a security issue", "fr": "Signaler une faille de sécurité", "es": "Notificar un problema de seguridad"},
    "legal_navigation": {"pt": "Nesta página", "en": "On this page", "fr": "Sur cette page", "es": "En esta página"},
    "privacy_title": {"pt": "Privacidade", "en": "Privacy", "fr": "Confidentialité", "es": "Privacidad"},
    "privacy_operation": {"pt": "Este é um portfólio pessoal para apresentar projetos e formas de contacto. Não existe aqui uma área de utilizador nem um sistema de pagamentos.", "en": "This is a personal portfolio for sharing projects and contact options. It does not include a user account area or a payment system.", "fr": "Il s’agit d’un portfolio personnel destiné à présenter des projets et des moyens de contact. Il ne contient ni espace utilisateur ni système de paiement.", "es": "Este es un portafolio personal para mostrar proyectos y formas de contacto. No incluye un área de usuario ni un sistema de pagos."},
    "legal_name": {"pt": "Responsável pelo tratamento", "en": "Data controller", "fr": "Responsable du traitement", "es": "Responsable del tratamiento"},
    "legal_address": {"pt": "Endereço comercial", "en": "Business address", "fr": "Adresse professionnelle", "es": "Domicilio comercial"},
    "legal_number": {"pt": "Número de empresa (BCE/KBO)", "en": "Enterprise number (BCE/KBO)", "fr": "Numéro d’entreprise (BCE/KBO)", "es": "Número de empresa (BCE/KBO)"},
    "legal_vat": {"pt": "Número de IVA", "en": "VAT number", "fr": "Numéro de TVA", "es": "Número de IVA"},
    "privacy_processing": {"pt": "Ao entrar em contato, você escolhe o que enviar. Usamos seus dados de contato e o conteúdo da mensagem para responder, preparar um orçamento a seu pedido e executar o serviço se for contratado. Conservamos as informações pelo tempo necessário ao atendimento e às obrigações legais aplicáveis.", "en": "When you contact us, you choose what to send. We use your contact details and message to reply, prepare a quote at your request, and carry out any agreed service. We keep the information for as long as needed to handle your request and meet applicable legal obligations.", "fr": "Quand vous nous contactez, vous choisissez les informations à transmettre. Nous utilisons vos coordonnées et votre message pour répondre, préparer un devis à votre demande et fournir le service convenu. Nous conservons ces informations le temps nécessaire au traitement de votre demande et au respect des obligations légales applicables.", "es": "Cuando nos contactas, tú decides qué enviar. Usamos tus datos de contacto y el contenido del mensaje para responder, preparar un presupuesto a petición tuya y prestar el servicio si lo contratas. Conservamos la información el tiempo necesario para atenderte y cumplir las obligaciones legales aplicables."},
    "privacy_links": {"pt": "Redes sociais e serviços de mensagens têm suas próprias políticas de privacidade quando você os acessa.", "en": "Social media and messaging services apply their own privacy policies when you visit them.", "fr": "Les réseaux sociaux et les services de messagerie appliquent leurs propres politiques de confidentialité lorsque vous y accédez.", "es": "Las redes sociales y los servicios de mensajería aplican sus propias políticas de privacidad cuando accedes a ellos."},
    "privacy_rights": {"pt": "Para exercer seus direitos sobre os dados, como acesso, correção ou exclusão quando cabível, use o nosso canal de contato. Você também pode apresentar uma reclamação à Autoridade de Proteção de Dados da Bélgica.", "en": "To exercise your data rights, such as access, correction, or deletion where applicable, use our contact channel. You can also file a complaint with the Belgian Data Protection Authority.", "fr": "Pour exercer vos droits sur vos données, comme l’accès, la rectification ou l’effacement le cas échéant, utilisez notre canal de contact. Vous pouvez aussi déposer une plainte auprès de l’Autorité de protection des données belge.", "es": "Para ejercer tus derechos sobre tus datos, como el acceso, la rectificación o la supresión cuando proceda, usa nuestro canal de contacto. También puedes presentar una reclamación ante la Autoridad de Protección de Datos de Bélgica."},
    "privacy_authority": {"pt": "Autoridade de Proteção de Dados da Bélgica", "en": "Belgian Data Protection Authority", "fr": "Autorité de protection des données belge", "es": "Autoridad de Protección de Datos de Bélgica"},
    "terms_title": {"pt": "Termos e condições", "en": "Terms and conditions", "fr": "Conditions générales", "es": "Términos y condiciones"},
    "terms_quote": {"pt": "Os exemplos apresentados neste site são projetos e ideias pessoais. Qualquer trabalho futuro terá de ser combinado diretamente, com o que será feito, os prazos e as condições definidos antes de começar.", "en": "The examples on this website are personal projects and ideas. Any future work would need to be agreed directly, with the scope, timing and conditions discussed before it starts.", "fr": "Les exemples présentés sur ce site sont des projets et des idées personnels. Tout travail futur devra faire l’objet d’un accord direct, avec le périmètre, les délais et les conditions définis avant de commencer.", "es": "Los ejemplos de este sitio son proyectos e ideas personales. Cualquier trabajo futuro deberá acordarse directamente, definiendo el alcance, los plazos y las condiciones antes de empezar."},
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
    "process_title": {"pt": "O meu jeito de trabalhar", "en": "How I approach a project", "fr": "Ma manière de travailler", "es": "Mi forma de trabajar"},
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
    "shop_about_discord": {"pt": "Gosto de experimentar bots que tornam um servidor mais organizado e agradável de usar.", "en": "I enjoy experimenting with bots that make a server easier and nicer to use.", "fr": "J’aime expérimenter des bots qui rendent un serveur plus organisé et agréable à utiliser.", "es": "Me gusta experimentar con bots que hacen que un servidor sea más organizado y agradable de usar."},
    "shop_about_web": {"pt": "Interessa-me criar páginas claras, rápidas e que continuem fáceis de usar no telemóvel.", "en": "I am interested in building clear, fast pages that remain easy to use on a phone.", "fr": "J’aime créer des pages claires et rapides, qui restent faciles à utiliser sur un téléphone.", "es": "Me interesa crear páginas claras y rápidas que sigan siendo fáciles de usar en el móvil."},
    "shop_about_jogos": {"pt": "Também gosto de brincar com ideias para jogos e perceber como transformar uma mecânica simples em algo divertido.", "en": "I also enjoy playing with game ideas and finding ways to turn a simple mechanic into something fun.", "fr": "J’aime aussi explorer des idées de jeux et voir comment transformer une mécanique simple en quelque chose d’amusant.", "es": "También me gusta probar ideas para juegos y ver cómo convertir una mecánica sencilla en algo divertido."},
    "shop_demo": {"pt": "Pequena demonstração interativa", "en": "Small interactive demo", "fr": "Petite démonstration interactive", "es": "Pequeña demostración interactiva"},
    "shop_demo_command": {"pt":"Comando de boas-vindas","en":"Welcome command","fr":"Commande de bienvenue","es":"Comando de bienvenida"},
    "demo_run": {"pt":"Executar","en":"Run","fr":"Exécuter","es":"Ejecutar"},
    "demo_discord_answer": {"pt":"Bem-vindo! Seu acesso ao servidor está pronto.","en":"Welcome! Your server access is ready.","fr":"Bienvenue ! Votre accès au serveur est prêt.","es":"¡Bienvenido! Ya puedes acceder al servidor."},
    "demo_mobile": {"pt":"Ver no celular","en":"View on mobile","fr":"Voir sur mobile","es":"Ver en el móvil"},
    "demo_desktop": {"pt":"Ver no desktop","en":"View on desktop","fr":"Voir sur ordinateur","es":"Ver en escritorio"},
    "demo_jump": {"pt":"Pular","en":"Jump","fr":"Sauter","es":"Saltar"},
    "demo_point": {"pt":"+1 ponto","en":"+1 point","fr":"+1 point","es":"+1 punto"},
    "home_headline": {"pt": "Gosto de transformar ideias", "en": "I like turning ideas", "fr": "J’aime transformer les idées", "es": "Me gusta convertir ideas"},
    "home_headline_accent": {"pt": "em projetos reais.", "en": "into real projects.", "fr": "en projets concrets.", "es": "en proyectos reales."},
    "home_intro": {"pt": "Sou estudante de desenvolvimento de software e este é o espaço onde vou reunindo o que faço e o que vou aprendendo. Aqui encontras bots para Discord, experiências web e pequenas aplicações. Nem tudo está perfeito ou terminado — faz parte do percurso.", "en": "I am a software development student, and this is where I collect the things I build and learn along the way. You will find Discord bots, web experiments and small applications here. Not everything is perfect or finished — that is part of the journey.", "fr": "Je suis étudiant en développement logiciel et c’est ici que je rassemble ce que je crée et ce que j’apprends. Tu trouveras des bots Discord, des essais web et de petites applications. Tout n’est pas parfait ni terminé — cela fait partie du parcours.", "es": "Soy estudiante de desarrollo de software y este es el espacio donde reúno lo que voy creando y aprendiendo. Aquí encontrarás bots para Discord, experimentos web y pequeñas aplicaciones. No todo está perfecto ni terminado: forma parte del camino."},
    "home_explore": {"pt":"Sobre mim","en":"About me","fr":"À propos","es":"Sobre mí"},
    "home_demo_channel": {"pt":"boas-vindas","en":"welcome","fr":"bienvenue","es":"bienvenida"},
    "home_solutions": {"pt": "Coisas que gosto de explorar", "en": "Things I enjoy exploring", "fr": "Ce que j’aime explorer", "es": "Cosas que me gusta explorar"},
    "home_process_link": {"pt": "Como costumo trabalhar", "en": "How I usually work", "fr": "Comment je travaille", "es": "Cómo suelo trabajar"},
    "home_about_link": {"pt": "Um pouco sobre mim", "en": "A little about me", "fr": "Un peu sur moi", "es": "Un poco sobre mí"},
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
