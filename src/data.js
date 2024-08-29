// images
import Logo from "../src/assets/img/header/logo.png";
import ResistanceImg from "../src/assets/img/workouts/CentroConciliacionExtraJudicial.jpg";
import BoxingImg from "../src/assets/img/workouts/CapacitacionNuevasTecnologias2.png";
import BodyPumpImg from "../src/assets/img/workouts/ProyectosProductivosEcosustentables.jpg";
import YogaImg from "../src/assets/img/workouts/EventosCiudadanos.webp";
import FullBodyImg from "../src/assets/img/workouts/IndicadoresGestionPublica3.jpg";
import FitnessImg from "../src/assets/img/workouts/LineasCreditos.jpg";
import BattleRopeImg from "../src/assets/img/workouts/AsesoriaLegalContable.png";
import CommunityImg1 from "../src/assets/img/community/img1.png";
import CommunityImg2 from "../src/assets/img/community/img2.png";
import CommunityImg3 from "../src/assets/img/community/img3.png";
import CommunityImg4 from "../src/assets/img/community/img4.png";
import JoinImg from "../src/assets/img/join/woman.png";
// icons
import UsersIcn from "../src/assets/img/about/icons/users-icn.svg";
import CalendarIcn from "../src/assets/img/workouts/icons/calendar.svg";
import PriceIcn from "../src/assets/img/pricing/icons/price.svg";
import CommunityIcn from "../src/assets/img/community/icons/community-icn.svg";
import QuestionMarkIcn from "../src/assets/img/faq/icons/question-mark.svg";

export const header = {
  logo: Logo,
  btnLoginText: "Log in",
  btnSignupText: "Sign Up",
};

export const nav = [
  { name: "Inicio", href: "/" },
  { name: "Quienes Somos", href: "/about" },
  { name: "Nuestro Trabajo", href: "/" },
  { name: "Publicaciones", href: "/" },
  { name: "Ejes Estrategicos", href: "/" },
  { name: "Productos", href: "/" },
  { name: "Contactenos", href: "/" },
];

export const banner = {
  titlePart1:
    "La gobernabilidad democrática es requisito para el Desarrollo Nacional",
  titlePart2: "... Ahora!",
  subtitle:
    "Por esto promovemos que la ciudadanía y sus organizaciones desarrollen políticas, planes y agendas inclusivas nacionales y regionales, que favorezcan el bien común y el desarrollo humano ...",
  textBtn: "Join Now",
  img: "",
};

export const about = {
  icon: UsersIcn,
  title: "Nuestra Mision",
  subtitle1:
    "Hoy existe un creciente consenso acerca de la importancia del BUEN GOBIERNO, para el crecimiento económico sustentable y la lucha contra la corrupcion, la pobreza y la exclusión. La complejidad de la problemática relativa a la gobernabilidad y al proceso de cambio institucional requiere herramientas de diagnóstico y análisis. Por ello, EDUCA DIGITAL desarrolla  Perfiles de Gobernabilidad como una herramienta de análisis y diagnóstico del grado de buen gobierno existente en nuestro pais. Nuestra mision es fortalecer la gobernabilidad democrática en el República del Perú.",
  subtitle2:
    "Reconocemos al ser humano como el gestor, centro y fin de la vida, por lo que nos proponemos la siguiente MISION: Promover el desarrollo humano, mejorando las condiciones sociales, ambientales, económicas y políticas de las poblaciones vulnerables en el territorio nacional; fortaleciendo capacidades de mujeres y hombres, para el ejercicio efectivo de sus derechos civicos y lograr la igualdad de oportunidades.",
  link: "Unete Ahora",
};

export const vision = {
  icon: UsersIcn,
  title: "Nuestra Vision",
  subtitle1:
    "Nuestra vision es convertir a EDUCA DIGITAL en un actor estratégico a nivel local, regional y nacional, con capacidad para establecer sinergias entre sectores públicos, privados y sociedad civil, incrementando la eficacia en la generación de cambios locales y creación de valor social. Obtener el reconocimiento de la sociedad por la alta calidad de nuestros servicios y el nivel profesional de nuestros colaboradores y colaboradoras.  Inspirar confianza en la población por la solidez de nuestros valores y principios.  Practicar y promover el ecumenismo, la democracia, la equidad, tolerancia, transparencia y solidaridad",
  subtitle2:
    "EDUCA DIGITAL es una institucion innovadora, democratizadora y generadora de oportunidades para una vida digna, con capacidad de fomentar e involucrarse em politicas locales, regionales y nacionales, que sirvan para la construccion de una sociedad mas justa y mas prospera.",
  link: "Unete Ahora",
};

export const workouts = {
  icon: CalendarIcn,
  title: "Nuestro Trabajo",
  programs: [
    {
      image: ResistanceImg,
      name: "Centro de Conciliacion Extrajudicial",
    },
    {
      image: BoxingImg,
      name: "Capacitacion en nuevas Tecnologias",
    },
    {
      image: BodyPumpImg,
      name: "Proyectos Productivos Ecosustentables con Energias Renovables",
    },
    {
      image: YogaImg,
      name: "Eventos ciudadanos para la Aperura Democratica",
    },
    {
      image: FullBodyImg,
      name: "Indicadores de eficiencia y buenas practicas, de la gestion publica",
    },
    {
      image: FitnessImg,
      name: "Lineas de creditos blandos para PYMEs",
    },
    {
      image: BattleRopeImg,
      name: "Asesoria Legal, Contable y Tributaria para PYMEs",
    },
  ],
};

export const pricing = {
  icon: PriceIcn,
  title: "Pricing plan",
  plans: [
    {
      name: "Basic",
      price: "20",
      list: [
        { name: "unlimited gym access" },
        { name: "1 training programs" },
        { name: "free fitness consultation" },
      ],
      delay: 600,
    },
    {
      name: "Premium",
      price: "35",
      list: [
        { name: "unlimited gym access" },
        { name: "5 training programs" },
        { name: "free fitness consultation" },
        { name: "personal trainer" },
      ],
      delay: 800,
    },
    {
      name: "Elite",
      price: "49",
      list: [
        { name: "unlimited gym access" },
        { name: "all training programs" },
        { name: "free fitness consultation" },
        { name: "personal trainer" },
        { name: "50% off drinks" },
      ],
      delay: 1000,
    },
  ],
};

export const community = {
  icon: CommunityIcn,
  title: "Community",
  testimonials: [
    {
      image: CommunityImg1,
      name: "Mark A.",
      message:
        "“Great location, great price and great, helpful people. What to want more?”",
    },
    {
      image: CommunityImg2,
      name: "Lauren K.",
      message:
        "“Gymme changed my life. Not only physically but mentally as well. I’m a better mother, and all around better human being because of this gym.”",
    },
    {
      image: CommunityImg3,
      name: "Jhon D.",
      message:
        "“Love these workouts! Trainers are knowledgeable and motivating. Gymme is wonderful!”",
    },
    {
      image: CommunityImg4,
      name: "Anne R.",
      message:
        "“Love these workouts! Trainers are knowledgeable and motivating. Gymme is wonderful!”",
    },
  ],
};

export const faq = {
  icon: QuestionMarkIcn,
  title: "FAQ",
  accordions: [
    {
      question: "How can I book a workout class?",
      answer:
        "Lorem ipsum dolor sit amet consectetur, adipisicing elit. Molestiae temporibus beatae, totam repudiandae nam recusandae ea dolores tempora maxime.",
    },
    {
      question: "Can I pay by cash for my membership?",
      answer:
        "Lorem ipsum dolor sit amet consectetur, adipisicing elit. Molestiae temporibus beatae, totam repudiandae nam recusandae ea dolores tempora maxime.",
    },
    {
      question: "What age do I need to be to join?",
      answer:
        "Lorem ipsum dolor sit amet consectetur, adipisicing elit. Molestiae temporibus beatae, totam repudiandae nam recusandae ea dolores tempora maxime.",
    },
    {
      question: "Are there any lockers?",
      answer:
        "Lorem ipsum dolor sit amet consectetur, adipisicing elit. Molestiae temporibus beatae, totam repudiandae nam recusandae ea dolores tempora maxime.",
    },
    {
      question: "How do I cancel my membership?",
      answer:
        "Lorem ipsum dolor sit amet consectetur, adipisicing elit. Molestiae temporibus beatae, totam repudiandae nam recusandae ea dolores tempora maxime.",
    },
    {
      question: "Is there water available at the gym?",
      answer:
        "Lorem ipsum dolor sit amet consectetur, adipisicing elit. Molestiae temporibus beatae, totam repudiandae nam recusandae ea dolores tempora maxime.",
    },
  ],
};

export const join = {
  image: JoinImg,
  title: "Wanna join & have fun?",
  subtitle:
    "We’ll keep you updated on the things you need to know about Gymme. Nothing more, nothing less.",
  btnText: "Join now",
};

export const footer = {
  logo: Logo,
  copyrightText: "All rights reserved. Gymme 2022.",
};
