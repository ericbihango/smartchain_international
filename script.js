const translations = {
  en: {
    topline:"Your strategic partner in East Africa",navHome:"Home",navAbout:"About",navServices:"Services",navVehicles:"Vehicle rental",navEquipment:"Electronic equipment",navDigital:"Digital solutions",navTraining:"IT training",navPartners:"Partners",navContact:"Contact",navPayment:"Payments",
    heroEyebrow:"Mobility • Technology • Skills",heroTitle:"SMARTCHAIN INTERNATIONAL – Your strategic partner in building the Africa of tomorrow.",heroLead:"Welcome to Smartchain, the place where those building the Africa of tomorrow come for inspiration.",discover:"Explore our services",requestQuote:"Request a quote",heroFleet:"Toyota Land Cruiser Hardtop vehicles available in DRC",
    aboutEyebrow:"Who we are",aboutTitle:"Reliable solutions for the organisations moving Africa forward.",aboutText:"SMARTCHAIN INTERNATIONAL supports NGOs, businesses and SMEs with integrated mobility, electronic equipment, digital solutions and business software training services.",talkToUs:"Let's discuss your project",statVehicles:"vehicles available",statOffices:"cities with offices",statMarkets:"regional markets",statFocus:"solutions for organisations",
    servicesEyebrow:"What we do",servicesTitle:"Our services",servicesLead:"One partner, multiple areas of expertise to meet your organisation's operational needs.",vehicleTitle:"Vehicle rental",vehicleText:"Chauffeur-driven Toyota Land Cruiser Hardtop rentals for professional and humanitarian missions in the DRC.",bookVehicle:"Request a reservation →",equipmentTitle:"Electronic equipment",equipmentText:"Computers, printers, phones, networking equipment and accessories for your business needs.",viewCatalog:"View catalogue →",digitalTitle:"Digital solutions",digitalText:"Website and platform design tailored to organisations, businesses and African SMEs.",digitalQuote:"Discuss your project →",trainingTitle:"IT training",trainingText:"Training and support for teams using business management software.",trainingRequest:"Request training →",
    fleetEyebrow:"Professional mobility in DRC",fleetTitle:"Ready for your field missions.",fleetText:"Our fleet of 13 Toyota Land Cruiser Hardtop vehicles is available with drivers to support your teams and partners across the Democratic Republic of Congo.",fleetPoint1:"13 Toyota Land Cruiser Hardtop vehicles",fleetPoint2:"Chauffeur-driven rental only",fleetPoint3:"Available in the DRC",fleetPoint4:"Quote based on route and duration",reserveNow:"Book a vehicle",
    catalogEyebrow:"Business supplies",catalogTitle:"Equipment for your organisation",allProducts:"Request the full catalogue →",prodComputers:"Computers",prodComputersText:"Laptops and desktop computers",prodPrinters:"Printers & photocopiers",prodPrintersText:"Professional printing solutions",prodNetwork:"Networking & telecoms",prodNetworkText:"Connectivity and infrastructure",prodMobile:"Phones & tablets",prodMobileText:"Devices and accessories",askQuote:"Request a quote",
    reservationEyebrow:"Plan a trip",reservationTitle:"Reservation request",reservationText:"Tell us about your mission. Our team will contact you to confirm availability and prepare a quote.",nameLabel:"Full name",orgLabel:"Organisation",emailLabel:"Email address",phoneLabel:"Phone / WhatsApp",dateLabel:"Preferred date",durationLabel:"Estimated duration",routeLabel:"Route / destination",detailsLabel:"Mission details",sendRequest:"Send request",
    trainingBandTitle:"Build your team's capabilities.",trainingBandText:"Practical business management software training tailored to your organisation.",trainingCTA:"Request training",
    partnersEyebrow:"Collaboration & trust",partnersTitle:"Our partners",partnersText:"We believe in lasting collaborations that strengthen organisations and communities.",partnerCaption:"The spaces above are reserved for authorised partner logos.",
    paymentEyebrow:"Service payments",paymentTitle:"Simple and convenient payments.",paymentText:"Use this form to submit your payment details. Our team will confirm your payment after verification.",payerLabel:"Payer / organisation name",amountLabel:"Amount",currencyLabel:"Currency",methodLabel:"Payment method",referenceLabel:"Invoice / service reference",payerPhoneLabel:"Phone used for payment",paymentSubmit:"Submit payment details",paymentDisclaimer:"This form does not debit an account. A payment provider integration is required to accept online transactions.",
    contactEyebrow:"Get in touch",contactTitle:"Let's talk about your needs.",contactText:"Our team is available to discuss your mobility, equipment, digital and training needs.",subjectLabel:"Subject",messageLabel:"Your message",sendMessage:"Send message",footerTagline:"The place where those building the Africa of tomorrow come for inspiration.",footerExplore:"Explore",footerServices:"Services",footerContact:"Contact us",rights:"All rights reserved."
  }
};
const langToggle=document.getElementById('langToggle');
let currentLang='fr';
function setLanguage(lang){
  currentLang=lang; document.documentElement.lang=lang;
  document.querySelectorAll('[data-i18n]').forEach(el=>{
    const key=el.dataset.i18n;
    if(lang==='en' && translations.en[key]) el.textContent=translations.en[key];
    else if(lang==='fr' && el.dataset.fr) el.textContent=el.dataset.fr;
    else if(lang==='fr' && translations.en[key]) {
      // Restore French copy from the original text saved on first switch.
      el.textContent=el.dataset.original || el.textContent;
    }
  });
  langToggle.textContent=lang==='fr'?'EN':'FR';
}
document.querySelectorAll('[data-i18n]').forEach(el=>el.dataset.original=el.textContent);
langToggle.addEventListener('click',()=>setLanguage(currentLang==='fr'?'en':'fr'));
const menuToggle=document.getElementById('menuToggle'), mainNav=document.getElementById('mainNav');
menuToggle.addEventListener('click',()=>{const open=mainNav.classList.toggle('open');menuToggle.setAttribute('aria-expanded',String(open));});
mainNav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{mainNav.classList.remove('open');menuToggle.setAttribute('aria-expanded','false');}));
document.getElementById('year').textContent=new Date().getFullYear();
function wireForm(formId,feedbackId,kind){
  const form=document.getElementById(formId), feedback=document.getElementById(feedbackId);
  form.addEventListener('submit',e=>{
    e.preventDefault();
    const data=Object.fromEntries(new FormData(form).entries());
    const subject=kind==='reservation'?'Demande de réservation SMARTCHAIN':kind==='payment'?'Informations de paiement SMARTCHAIN':'Demande via le site SMARTCHAIN';
    const body=Object.entries(data).map(([k,v])=>`${k}: ${v}`).join('\n');
    const mailto=`mailto:contact@smartchain-int.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    feedback.textContent=currentLang==='fr'?'Votre application e-mail va s’ouvrir avec les informations. Vérifiez puis envoyez le message.':'Your email app will open with the details. Review and send the message.';
    window.location.href=mailto;
  });
}
wireForm('reservationForm','reservationFeedback','reservation');
wireForm('paymentForm','paymentFeedback','payment');
wireForm('contactForm','contactFeedback','contact');
