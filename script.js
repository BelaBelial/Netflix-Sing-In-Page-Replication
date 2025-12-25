//lista de todas as traducoes -> key, value pairs
console.log("=== JavaScript carregou! ===");
const translation = {
    eng: {
        title: "Sign In", 
        email: "Email",
        password: "Password", 
        signinBut: "Sign In", 
        or: "OR",
        codBut: "Use a Sign-in Code", 
        forgotP: "Forgot passoword?", 
        remember: "Remember me",
        new: "New to Netflix?",
        signup: "Sign-Up now.",
        protect: "This page is protected by Google reCAPTCHA to ensure you're not a bot.",
        learnmore: "Learn more.",
        questions: "Questions? Call 0800 591 8943 (Toll-Free)", 
        faq: "FAQ", 
        help: "Help Center", 
        terms: "Terms of Use", 
        privacy: "Privacy", 
        cookie: "Cookie Preferences", 
        info: "Corporate Information"
    },

    port: {
        title: "Entrar", 
        email: "Email",
        password: "Senha", 
        signinBut: "Entrar", 
        or: "OU",
        codBut: "Usar um código de acesso", 
        forgotP: "Esqueceu a senha?", 
        remember: "Lemnbre-se de mim",
        new: "Primeira vez aqui?",
        signup: "Assine agora.",
        protect: "Esta página é protegida pelo Google reCAPTCHA para garantir que você não é um robô.",
        learnmore: "Saiba mais.",
        questions: "Dúvidas? Ligue para 0800 591 8943 (ligação grátis)", 
        faq: "Perguntas frequentes", 
        help: "Central de Ajuda", 
        terms: "Termos de Uso", 
        privacy: "Privacidade", 
        cookie: "Preferências de cookies", 
        info: "Informações corporativas"
    }
}

function switchLang(){
    const selectedLang = document.getElementById('languags').value;
    const texts = translation[selectedLang];

    //vou usar o querySelector aq para fazer as trocas. obs: ele seleciona em ordem, o primeiro elemento com a tag/id/class no html

    //titulo
    document.querySelector('h1').textContent = texts.title;

    //input fields
    document.querySelector('#email').placeholder = texts.email;
    document.querySelector('#password').placeholder = texts.password;
    document.querySelector('#button').textContent = texts.signinBut;

    //second part of the form
    document.querySelector('.or').textContent = texts.or;
    document.querySelector('#button2').textContent = texts.codBut;
    document.querySelector('.forgot').textContent = texts.forgotP;
    document.querySelector('#remember').textContent = texts.remember;
    document.querySelector('#new').textContent = texts.new;
    document.querySelector('#signup').textContent = texts.signup;
    document.querySelector('.mini').textContent = texts.protect;
    document.querySelector('#learn').textContent = texts.learnmore;

    //footer content
    document.querySelector('#pp').textContent = texts.questions;
    document.querySelector('#faq').textContent = texts.faq;
    document.querySelector('#help').textContent = texts.help;
    document.querySelector('#terms').textContent = texts.terms;
    document.querySelector('#privacy').textContent = texts.privacy;
    document.querySelector('#coo').textContent = texts.cookie;
    document.querySelector('#inf').textContent = texts.info;
}

//chamada de funcao que fica verificando quando o idioma do <select> fica mudando
document.getElementById('languags').addEventListener('change', switchLang);