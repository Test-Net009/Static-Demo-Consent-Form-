
document.addEventListener("DOMContentLoaded", function () {
  const branding = {"id":"6867705c2765e97c85121b3e","name":"Marketing_Test","description":"","logo":"","companyName":"Test Seqrite Consent form ltd","logoAlignment":"center","headerFontFamily":"Calibri","headerFontSize":"Normal","headerFontColor":"#ef5350","headerFontStyle":null,"primaryButtonLabel":"Submit","primaryFontSize":null,"primaryFontStyle":null,"primaryFontColor":"#ffeb3b","primaryButtonColor":null,"secondaryButtonLabel":"Cancel","secondaryFontSize":null,"secondaryFontStyle":null,"secondaryFontColor":"#ffee58","footerAlignment":"right","status":"PUBLISHED","createdOn":1751609436193,"assignTo":0,"brandingTranslation":[{"language":"English","languageCode":"en","companyName":"Test Seqrite Consent form ltd","primaryButtonLabel":"Submit","secondaryButtonLabel":"Cancel"},{"language":"Hindi","languageCode":"hi","companyName":"Test Seqrite Consent form ltd","primaryButtonLabel":"जमा करना","secondaryButtonLabel":"रद्द करना"},{"language":"Marathi","languageCode":"mr","companyName":"Test Seqrite Consent form ltd","primaryButtonLabel":"सबमिट करा","secondaryButtonLabel":"रद्द करा"},{"language":"Bengali","languageCode":"bn","companyName":"Test Seqrite Consent form ltd","primaryButtonLabel":"জমা দিন","secondaryButtonLabel":"বাতিল করুন"},{"language":"Gujarati","languageCode":"gu","companyName":"Test Seqrite Consent form ltd","primaryButtonLabel":"સબમિટ કરો","secondaryButtonLabel":"રદ કરો"},{"language":"French","languageCode":"fr","companyName":"Test Seqrite Consent form ltd","primaryButtonLabel":"Soumettre","secondaryButtonLabel":"Annuler"},{"language":"Odia (Oriya)","languageCode":"or","companyName":"Test Seqrite Consent form ltd","primaryButtonLabel":"ଦାଖଲ କରନ୍ତୁ","secondaryButtonLabel":"ବାତିଲ କରନ୍ତୁ"}],"primaryButtonbgColor":"#ede7f6","primaryButtonborderColor":"#404040","secondaryButtonBgColor":"#e0f2f1","secondaryButtonBorderColor":"#404040"};
  const brandingTranslation = branding.brandingTranslation || [];
  const permissions = [{"id":"68a318e07be4b729710bf5e8","text":"<p><span style=\"color:#5319e7;\"><span style=\"background-color:#fef2c0;\">Would you like to receive email updates from us?</span></span></p>","templateId":"6891e5737be4b729710bf522","purposeId":"6846a058be761974ae478cb3","defineOptions":true,"elementType":"RADIOBUTTON","mandatory":true,"allowMultipleSelection":false,"options":["Yes, send me all updates","Only send me important updates","No, I do not want to receive any emails"],"permissionTranslation":[{"language":"English","languageCode":"en","text":"<p><span style=\"color:#5319e7;\"><span style=\"background-color:#fef2c0;\">Would you like to receive email updates from us?</span></span></p>","options":["Yes, send me all updates","Only send me important updates","No, I do not want to receive any emails"]},{"language":"Hindi","languageCode":"hi","text":"<p><span style=\"color:#5319e7;\"><span style=\"background-color:#fef2c0;\">क्या आप हमसे ईमेल अपडेट प्राप्त करना चाहेंगे?</span></span></p>","options":["हाँ, मुझे सभी अपडेट भेजें","मुझे केवल महत्वपूर्ण अपडेट भेजें","नहीं, मैं कोई ईमेल प्राप्त नहीं करना चाहता"]},{"language":"Marathi","languageCode":"mr","text":"<p><span style=\"color:#5319e7;\"><span style=\"background-color:#fef2c0;\">तुम्हाला आमच्याकडून ईमेल अपडेट्स मिळवायचे आहेत का?</span></span></p>","options":["हो, मला सर्व अपडेट पाठवा.","मला फक्त महत्त्वाचे अपडेट पाठवा","नाही, मला कोणतेही ईमेल मिळवायचे नाहीत."]},{"language":"Bengali","languageCode":"bn","text":"<p><span style=\"color:#5319e7;\"><span style=\"background-color:#fef2c0;\">আপনি কি আমাদের কাছ থেকে ইমেল আপডেট পেতে চান?</span></span></p>","options":["হ্যাঁ, আমাকে সব আপডেট পাঠান।","আমাকে শুধুমাত্র গুরুত্বপূর্ণ আপডেট পাঠান","না, আমি কোনও ইমেল পেতে চাই না।"]},{"language":"Gujarati","languageCode":"gu","text":"<p><span style=\"color:#5319e7;\"><span style=\"background-color:#fef2c0;\">શું તમે અમારા તરફથી ઇમેઇલ અપડેટ્સ મેળવવા માંગો છો?</span></span></p>","options":["હા, મને બધા અપડેટ્સ મોકલો.","મને ફક્ત મહત્વપૂર્ણ અપડેટ્સ મોકલો","ના, હું કોઈ ઇમેઇલ પ્રાપ્ત કરવા માંગતો નથી."]},{"language":"French","languageCode":"fr","text":"<p><span style=\"color:#5319e7;\"><span style=\"background-color:#fef2c0;\">Souhaitez-vous recevoir des mises à jour par e-mail de notre part ?</span></span></p>","options":["Oui, envoyez-moi toutes les mises à jour","Envoyez-moi uniquement les mises à jour importantes","Non, je ne souhaite pas recevoir d&#39;e-mails"]},{"language":"Odia (Oriya)","languageCode":"or","text":"<p><span style=\"color:#5319e7;\"><span style=\"background-color:#fef2c0;\">ଆପଣ ଆମଠାରୁ ଇମେଲ୍ ଅପଡେଟ୍ ପାଇବାକୁ ଚାହାଁନ୍ତି କି?</span></span></p>","options":["ହଁ, ମୋତେ ସମସ୍ତ ଅପଡେଟ୍ ପଠାନ୍ତୁ","ମୋତେ କେବଳ ଗୁରୁତ୍ୱପୂର୍ଣ୍ଣ ଅପଡେଟଗୁଡ଼ିକ ପଠାନ୍ତୁ","ନା, ମୁଁ କୌଣସି ଇମେଲ୍ ପାଇବାକୁ ଚାହୁଁନାହିଁ।"]}]},{"id":"68a318e07be4b729710bf5e9","text":"<p>Do you agree to receive personalised ads based on your data?</p>","templateId":"6891e5737be4b729710bf522","purposeId":"6846a058be761974ae478cb3","defineOptions":true,"elementType":"DROPDOWN","mandatory":true,"allowMultipleSelection":true,"options":["Yes, personalize my ads","Yes, limited personalization","No, do not personalize ads"],"permissionTranslation":[{"language":"English","languageCode":"en","text":"<p>Do you agree to receive personalised ads based on your data?</p>","options":["Yes, personalize my ads","Yes, limited personalization","No, do not personalize ads"]},{"language":"Hindi","languageCode":"hi","text":"<p>क्या आप अपने डेटा के आधार पर वैयक्तिकृत विज्ञापन प्राप्त करने के लिए सहमत हैं?</p>","options":["हाँ, मेरे विज्ञापनों को वैयक्तिकृत करें","हाँ, सीमित निजीकरण","नहीं, विज्ञापनों को निजीकृत न करें"]},{"language":"Marathi","languageCode":"mr","text":"<p>तुमच्या डेटावर आधारित वैयक्तिकृत जाहिराती प्राप्त करण्यास तुम्ही सहमत आहात का?</p>","options":["हो, माझ्या जाहिराती वैयक्तिकृत करा","हो, मर्यादित वैयक्तिकरण","नाही, जाहिराती वैयक्तिकृत करू नका"]},{"language":"Bengali","languageCode":"bn","text":"<p>আপনার তথ্যের উপর ভিত্তি করে ব্যক্তিগতকৃত বিজ্ঞাপন পেতে আপনি কি সম্মত?</p>","options":["হ্যাঁ, আমার বিজ্ঞাপনগুলি ব্যক্তিগতকৃত করুন","হ্যাঁ, সীমিত ব্যক্তিগতকরণ","না, বিজ্ঞাপন ব্যক্তিগতকৃত করবেন না"]},{"language":"Gujarati","languageCode":"gu","text":"<p>શું તમે તમારા ડેટાના આધારે વ્યક્તિગત જાહેરાતો પ્રાપ્ત કરવા માટે સંમત થાઓ છો?</p>","options":["હા, મારી જાહેરાતોને વ્યક્તિગત બનાવો","હા, મર્યાદિત વૈયક્તિકરણ","ના, જાહેરાતોને વ્યક્તિગત કરશો નહીં"]},{"language":"French","languageCode":"fr","text":"<p>Acceptez-vous de recevoir des publicités personnalisées en fonction de vos données ?</p>","options":["Oui, personnaliser mes annonces","Oui, personnalisation limitée","Non, ne personnalisez pas les publicités"]},{"language":"Odia (Oriya)","languageCode":"or","text":"<p>ଆପଣଙ୍କ ତଥ୍ୟ ଉପରେ ଆଧାର କରି ବ୍ୟକ୍ତିଗତକୃତ ବିଜ୍ଞାପନ ପାଇବାକୁ ଆପଣ ରାଜି କି?</p>","options":["ହଁ, ମୋ ବିଜ୍ଞାପନଗୁଡ଼ିକୁ ବ୍ୟକ୍ତିଗତକୃତ କରନ୍ତୁ","ହଁ, ସୀମିତ ବ୍ୟକ୍ତିଗତକରଣ","ନା, ବିଜ୍ଞାପନଗୁଡ଼ିକୁ ବ୍ୟକ୍ତିଗତକୃତ କରନ୍ତୁ ନାହିଁ"]}]},{"id":"68a318e07be4b729710bf5ea","text":"<p>What level of data collection are you comfortable with?</p>","templateId":"6891e5737be4b729710bf522","purposeId":"6846a058be761974ae478cb3","defineOptions":true,"elementType":"DROPDOWN","mandatory":true,"allowMultipleSelection":false,"options":["Full consent – collect and store all relevant data","Limited consent – only store what's necessary","No consent – do not store my data beyond this session"],"permissionTranslation":[{"language":"English","languageCode":"en","text":"<p>What level of data collection are you comfortable with?</p>","options":["Full consent – collect and store all relevant data","Limited consent – only store what's necessary","No consent – do not store my data beyond this session"]},{"language":"Hindi","languageCode":"hi","text":"<p>आप डेटा संग्रहण के किस स्तर से सहज हैं?</p>","options":["पूर्ण सहमति - सभी प्रासंगिक डेटा एकत्र करें और संग्रहीत करें","सीमित सहमति - केवल आवश्यक सामग्री ही संग्रहित करें","कोई सहमति नहीं - इस सत्र से आगे मेरा डेटा संग्रहीत न करें"]},{"language":"Marathi","languageCode":"mr","text":"<p>डेटा संकलनाच्या कोणत्या पातळीबद्दल तुम्हाला समाधान वाटते?</p>","options":["पूर्ण संमती - सर्व संबंधित डेटा गोळा आणि संग्रहित करा.","मर्यादित संमती - फक्त आवश्यक तेच साठवा","संमती नाही - या सत्राच्या पलीकडे माझा डेटा साठवू नका."]},{"language":"Bengali","languageCode":"bn","text":"<p>কোন স্তরের তথ্য সংগ্রহে আপনি স্বাচ্ছন্দ্য বোধ করেন?</p>","options":["সম্পূর্ণ সম্মতি - সমস্ত প্রাসঙ্গিক তথ্য সংগ্রহ এবং সংরক্ষণ করা","সীমিত সম্মতি - শুধুমাত্র প্রয়োজনীয় জিনিসগুলি সংরক্ষণ করুন","সম্মতি নেই - এই সেশনের পরে আমার ডেটা সংরক্ষণ করবেন না"]},{"language":"Gujarati","languageCode":"gu","text":"<p>ડેટા સંગ્રહના કયા સ્તરથી તમે આરામદાયક છો?</p>","options":["સંપૂર્ણ સંમતિ - બધા સંબંધિત ડેટા એકત્રિત અને સંગ્રહિત કરો.","મર્યાદિત સંમતિ - ફક્ત જરૂરી હોય તે જ સંગ્રહિત કરો","કોઈ સંમતિ નથી - આ સત્ર પછી મારો ડેટા સ્ટોર કરશો નહીં."]},{"language":"French","languageCode":"fr","text":"<p>Avec quel niveau de collecte de données êtes-vous à l’aise ?</p>","options":["Consentement complet – collecter et stocker toutes les données pertinentes","Consentement limité – ne stocker que ce qui est nécessaire","Pas de consentement – ne pas stocker mes données au-delà de cette session"]},{"language":"Odia (Oriya)","languageCode":"or","text":"<p>ଆପଣ କେଉଁ ସ୍ତରର ତଥ୍ୟ ସଂଗ୍ରହ ସହିତ ଆରାମଦାୟକ?</p>","options":["ପୂର୍ଣ୍ଣ ସମ୍ମତି - ସମସ୍ତ ପ୍ରାସଙ୍ଗିକ ତଥ୍ୟ ସଂଗ୍ରହ ଏବଂ ସଂରକ୍ଷଣ କରନ୍ତୁ","ସୀମିତ ସମ୍ମତି – କେବଳ ଆବଶ୍ୟକ ଜିନିଷ ସଂରକ୍ଷଣ କରନ୍ତୁ","କୌଣସି ସମ୍ମତି ନାହିଁ – ଏହି ସେସନ୍ ପରେ ମୋର ଡାଟା ଷ୍ଟୋର୍ କରନ୍ତୁ ନାହିଁ"]}]},{"id":"68a318e07be4b729710bf5eb","text":"<p>Consent &amp; Agreement (Please read the policy)</p>","templateId":"6891e5737be4b729710bf522","purposeId":"6846a058be761974ae478cb3","defineOptions":true,"elementType":"CHECKBOX","mandatory":false,"allowMultipleSelection":false,"options":["I have read and understood the policy"],"permissionTranslation":[{"language":"English","languageCode":"en","text":"<p>Consent &amp; Agreement (Please read the policy)</p>","options":["I have read and understood the policy"]},{"language":"Hindi","languageCode":"hi","text":"<p>सहमति एवं अनुबंध (कृपया नीति पढ़ें)</p>","options":["मैंने नीति पढ़ और समझ ली है"]},{"language":"Marathi","languageCode":"mr","text":"<p>संमती आणि करार (कृपया धोरण वाचा)</p>","options":["मी धोरण वाचले आहे आणि मला ते समजले आहे."]},{"language":"Bengali","languageCode":"bn","text":"<p>সম্মতি এবং চুক্তি (দয়া করে নীতিমালাটি পড়ুন)</p>","options":["আমি নীতিটি পড়েছি এবং বুঝতে পেরেছি।"]},{"language":"Gujarati","languageCode":"gu","text":"<p>સંમતિ અને કરાર (કૃપા કરીને નીતિ વાંચો)</p>","options":["મેં નીતિ વાંચી અને સમજી લીધી છે."]},{"language":"French","languageCode":"fr","text":"<p>Consentement et accord (Veuillez lire la politique)</p>","options":["J&#39;ai lu et compris la politique"]},{"language":"Odia (Oriya)","languageCode":"or","text":"<p>ସମ୍ମତି ଏବଂ ଚୁକ୍ତିନାମା (ଦୟାକରି ନୀତି ପଢ଼ନ୍ତୁ)</p>","options":["ମୁଁ ନୀତିଟି ପଢ଼ିଛି ଏବଂ ବୁଝିଛି।"]}]}];
  const languageDropdown = document.getElementById("languageDropdown");

  function updateTranslations(lang) {
    // Update branding
    const brandTrans = brandingTranslation.find(bt => bt.language.toLowerCase() === lang);
    if (brandTrans) {
      document.querySelector('[data-translate="companyName"]').textContent = brandTrans.companyName || branding.companyName;
      document.querySelector('[data-translate="submitBtn"]').textContent = brandTrans.primaryButtonLabel || branding.primaryButtonLabel;
      document.querySelector('[data-translate="cancelBtn"]').textContent = brandTrans.secondaryButtonLabel || branding.secondaryButtonLabel;
    }

    // Clear and re-render permissions
    const container = document.getElementById("permissions");
    container.innerHTML = "";

    permissions.forEach(permission => {
  const translation = permission.permissionTranslation.find(pt => pt.language.toLowerCase() === lang);
  const rawText = translation?.text || permission.text;
  const text = rawText.trim(); 

  const options = translation?.options || permission.options || [];

  const block = document.createElement('div');
  block.className = 'permission-block';

  const question = document.createElement('p');
  question.setAttribute('data-translate-text', permission.id);

     if (permission.mandatory) {
        // question.innerHTML = `${text} <span class="mandatory">*</span>`;
        question.innerHTML = `${decodeHtmlEntities(text)} <span class="mandatory">*</span>`;

      }  else {
        // question.innerHTML = text;
        question.innerHTML = decodeHtmlEntities(text);
  }

  block.appendChild(question);

      if (permission.elementType === 'CHECKBOX') {
        options.forEach(option => {
          const label = document.createElement('label');
          label.className = 'checkbox-label';
          label.innerHTML = `<input type="checkbox" name="${permission.id}" value="${option}" data-translate-option="${permission.id}"> ${option}`;
          block.appendChild(label);
        });
      } else if (permission.elementType === 'RADIOBUTTON') {
        options.forEach(option => {
          const label = document.createElement('label');
          label.className = 'radio-label';
          label.innerHTML = `<input type="radio" name="${permission.id}" value="${option}" data-translate-option="${permission.id}"> ${option}`;
          block.appendChild(label);
        });
      } else if (permission.elementType === 'DROPDOWN') {

        if (permission.allowMultipleSelection) {
          const wrapper = document.createElement('div');
          wrapper.className = 'custom-multiselect-wrapper';
        
          const displayBox = document.createElement('div');
          displayBox.className = 'custom-multiselect-display';
        
          // Create span to hold the selected text
          const displayText = document.createElement('span');
          displayText.className = 'custom-multiselect-text';
          displayText.textContent = 'Select options';
        
          displayBox.appendChild(displayText);
          wrapper.appendChild(displayBox);
        
          const optionsBox = document.createElement('div');
          optionsBox.className = 'custom-options-box';
        
          options.forEach(opt => {
            const label = document.createElement('label');
            label.className = 'custom-option';
        
            const checkbox = document.createElement('input');
            checkbox.type = 'checkbox';
            checkbox.value = opt;
            checkbox.name = permission.id;
        
            checkbox.addEventListener('change', () => {
              const selected = Array.from(wrapper.querySelectorAll('input[type="checkbox"]:checked'))
                .map(cb => cb.value);
              const selectedText = selected.join(', ');
              displayText.textContent = selected.length ? selectedText : 'Select options';
              displayBox.title = selected.length ? selectedText : '';
            });
        
            label.appendChild(checkbox);
            label.append(opt);
            optionsBox.appendChild(label);
          });
        
          wrapper.appendChild(optionsBox);
        
          displayBox.addEventListener('click', () => {
            optionsBox.classList.toggle('show');
            displayBox.classList.toggle('open');
          });
        
          document.addEventListener('click', (e) => {
            if (!wrapper.contains(e.target)) {
              optionsBox.classList.remove('show');
              displayBox.classList.remove('open');
            }
          });
        
          block.appendChild(wrapper);
        }else{
           const select = document.createElement('select');
        select.className = 'dropdown';
        select.name = permission.id;
        select.setAttribute('data-translate-dropdown', permission.id);
        options.forEach(opt => {
          const optEl = document.createElement('option');
          optEl.value = opt;
          optEl.textContent = opt;
          select.appendChild(optEl);
        });
        block.appendChild(select);
        }
       
      }

      container.appendChild(block);
    });
  }

  languageDropdown.addEventListener("change", function () {
    updateTranslations(this.value.toLowerCase());
  });

  updateTranslations("english");

  let createConsentRequestList = [];
  let dataPrincipleIdList = [];

  // function setDataPrincipleIdList() {
  //   dataPrincipleIdList.push({ key: 'email', value: 'abc@c@emai.com' });
  // }

  function setDataPrincipleIdList() {
  // const email =  document.getElementById('inputEmail').value;
  const email =  'email';
  let obj = {
    key: 'email',
    value: email
  };
  dataPrincipleIdList.push(obj);
}

function decodeHtmlEntities(html) {
  const txt = document.createElement("textarea");
  txt.innerHTML = html;
  return txt.value;
}

  function sendConsent() {
  const errorDiv = document.getElementById('error-message');
 
  fetch('https://demo-shp.qhtpl.com/cpm-api/consent/v1/createOrUpdateConsent', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ createConsentRequestDtoWrapper: createConsentRequestList })
  }).then(res => res.json())
    .then(data => {
      if (data.response) {
        // Success case (optional: you can redirect or show success message here)
        console.log('API Response:', data);
    if (data.statusCode === 200) {
      showToast('Consent saved successfully!', 'success');
    } else {
      showToast(data.statusMessage || 'Something went wrong.', 'error');
    }
      } else {
        // API returned error
        // errorDiv.textContent = data.message || "Something went wrong. Please try again.";
      }
    })
    .catch(err => {
      // Network error or other failure
         console.error(err);
    showToast('Failed to submit. Please check your network connection.', 'error');
    });
}

    function showToast(message, type) {
  const toast = document.getElementById('toast');
  toast.textContent = message;
  toast.style.backgroundColor = type === 'success' ? '#4CAF50' : '#f44336'; // green for success, red for error
  toast.style.visibility = 'visible';
  toast.style.opacity = '1';
  setTimeout(() => {
    toast.style.visibility = 'hidden';
    toast.style.opacity = '0';
  }, 3000); // hide after 3 seconds
}


  // function getFormValues() {
  //   setDataPrincipleIdList();
  //   createConsentRequestList = [];
  //   const container = document.querySelector(".consent");
  //   const elements = container.querySelectorAll('[name]');
  //   elements.forEach(el => {
  //     const name = el.name;
  //     const value = el.type === "checkbox" || el.type === "radio"
  //       ? el.checked ? el.value : null
  //       : el.value;

  //     if (value !== null && value !== undefined) {
  //       let request = createConsentRequestList.find(req => req.permissionId === name);
  //       if (!request) {
  //         request = {
  //           dataPrincipalIdList: dataPrincipleIdList,
  //           permissionId: name,
  //           consentReceivedType: "FORMS",
  //           optedFor: []
  //         };
  //         createConsentRequestList.push(request);
  //       }
  //       if (!request.optedFor.includes(value)) {
  //         request.optedFor.push(value);
  //       }
  //     }
  //   });
  //   console.log('Collected Form Data:', createConsentRequestList);
  //   sendConsent();
  // }

  function getFormValues() {
  setDataPrincipleIdList();
 
  let consentDiv = document.querySelector('#permissions');
  let checkboxes = consentDiv.querySelectorAll('input[type="checkbox"]:checked');
  let radioButtons = consentDiv.querySelectorAll('input[type="radio"]:checked');
  let dropdowns = consentDiv.querySelectorAll('select');
 
  checkboxes.forEach(checkbox => {
    let label = checkbox.closest('label') ? checkbox.closest('label').innerText : checkbox.value;
    let permissionId = checkbox.name;
    let permissionFound = false;
    let obj = createConsentRequestList.find((o, i) => {
      if (o.permissionId === permissionId) {
        createConsentRequestList[i].optedFor.push(label);
        permissionFound = true;
        return true;
      }
    });
 
    if (!permissionFound) {
      let request = {
        dataPrincipalIdList: dataPrincipleIdList,
        permissionId: permissionId,
        consentReceivedType: 'FORMS',
        optedFor: [label],
        consentLanguage : languageDropdown.value.toLowerCase()
      };
      createConsentRequestList.push(request);
    }
  });
 
  radioButtons.forEach(radioButton => {
    let label = radioButton.closest('label') ? radioButton.closest('label').innerText : radioButton.value;
    let permissionId = radioButton.name;
    let permissionFound = false;
    let obj = createConsentRequestList.find((o, i) => {
      if (o.permissionId === permissionId) {
        createConsentRequestList[i].optedFor.push(label);
        permissionFound = true;
        return true;
      }
    });
 
    if (!permissionFound) {
      let request = {
        dataPrincipalIdList: dataPrincipleIdList,
        permissionId: permissionId,
        consentReceivedType: 'FORMS',
        optedFor: [label],
        consentLanguage : languageDropdown.value.toLowerCase()
      };
      createConsentRequestList.push(request);
    }
  });
 
  dropdowns.forEach(dropdown => {
    let selectedOption = dropdown.options[dropdown.selectedIndex];
    let permissionId = dropdown.name;
    let permissionFound = false;
    let obj = createConsentRequestList.find((o, i) => {
      if (o.permissionId === permissionId) {
        createConsentRequestList[i].optedFor.push(selectedOption.innerText);
        permissionFound = true;
        return true;
      }
    });
 
    if (!permissionFound) {
      let request = {
        dataPrincipalIdList: dataPrincipleIdList,
        permissionId: permissionId,
        consentReceivedType: 'FORMS',
        optedFor: [selectedOption.innerText],
        consentLanguage : languageDropdown.value.toLowerCase()
      };
      createConsentRequestList.push(request);
    }
  });
 
  const consentElements = document.querySelectorAll('.consent [name]');
 
  consentElements.forEach(element => {
    const name = element.getAttribute('name');
    let permissionFound = false;
    let obj = createConsentRequestList.find((o, i) => {
      if (o.permissionId === name) {
        permissionFound = true;
        return true;
      }
    });
 
    if (!permissionFound) {
      let request = {
        dataPrincipalIdList: dataPrincipleIdList,
        permissionId: name,
        consentReceivedType: 'FORMS',
        optedFor: [],
        consentLanguage : languageDropdown.value.toLowerCase()
      };
      createConsentRequestList.push(request);
    }
  });
 
  console.log("Final Consent Payload:", createConsentRequestList);
  sendConsent();
}

 document.querySelector(".submit").addEventListener("click", function (e) {
  e.preventDefault();
  
  // Clear previous errors
  document.querySelectorAll('.error-message').forEach(el => el.remove());
  document.querySelectorAll('.error-border').forEach(el => el.classList.remove('error-border'));

  const container = document.querySelector(".consent");
  const elements = container.querySelectorAll('[name]');
  
  let hasError = false;
  let permissionTracker = {};

  elements.forEach(el => {
    const name = el.name;
    const value = (el.type === "checkbox" || el.type === "radio")
      ? el.checked ? el.value : null
      : el.value.trim();

    if (!permissionTracker[name]) {
      permissionTracker[name] = [];
    }
    if (value !== null && value !== undefined) {
      permissionTracker[name].push(value);
    }
  });

  // Validate mandatory permissions
  permissions.forEach(permission => {
    if (permission.mandatory) {
      const selectedValues = permissionTracker[permission.id] || [];
      if (selectedValues.length === 0) {
        hasError = true;

        // Find the related permission block
        const block = Array.from(document.querySelectorAll(".permission-block"))
          .find(div => {
            const p = div.querySelector('p[data-translate-text]');
            return p && p.getAttribute('data-translate-text') === permission.id;
          });

        if (block) {
          // Add error message
          const error = document.createElement('div');
          error.className = 'error-message';
          error.textContent = 'This field is required.';
          block.appendChild(error);

          // Highlight options
          const inputs = block.querySelectorAll('input, select');
          inputs.forEach(input => input.classList.add('error-border'));
        }
      }
    }
  });

  if (!hasError) {
    getFormValues();  // Only submit if no error
  }
});

});
