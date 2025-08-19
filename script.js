
document.addEventListener("DOMContentLoaded", function () {
  const branding = {"id":"6880ef83d920db50e4d539cf","name":"Star Health Website","description":"","logo":"https://oj6kmc.sqdataprivacy.com/cpm-api/upload/v1/fileDownloads?fileUrl=hdfs://sdp-hdfs-namenode.hdfs.svc.cluster.local:9820/jars/1753285836775_StarHealthLogo.png","companyName":"Star Health Insurance","logoAlignment":"center","headerFontFamily":"Arial","headerFontSize":"Normal","headerFontColor":"#0d47a1","headerFontStyle":null,"primaryButtonLabel":"Submit","primaryFontSize":null,"primaryFontStyle":null,"primaryFontColor":"#e3f2fd","primaryButtonColor":null,"secondaryButtonLabel":"Cancel","secondaryFontSize":null,"secondaryFontStyle":null,"secondaryFontColor":"#e3f2fd","footerAlignment":"right","status":"PUBLISHED","createdOn":1753280387492,"assignTo":0,"brandingTranslation":[{"language":"English","languageCode":"en","companyName":"Star Health Insurance","primaryButtonLabel":"Submit","secondaryButtonLabel":"Cancel"},{"language":"Hindi","languageCode":"hi","companyName":"Star Health Insurance","primaryButtonLabel":"Submit","secondaryButtonLabel":"Cancel"},{"language":"Marathi","languageCode":"mr","companyName":"Star Health Insurance","primaryButtonLabel":"Submit","secondaryButtonLabel":"Cancel"},{"language":"Tamil","languageCode":"ta","companyName":"Star Health Insurance","primaryButtonLabel":"Submit","secondaryButtonLabel":"Cancel"}],"primaryButtonbgColor":"#1a237e","primaryButtonborderColor":"#1a237e","secondaryButtonBgColor":"#1a237e","secondaryButtonBorderColor":"#1a237e"};
  const brandingTranslation = branding.brandingTranslation || [];
  const permissions = [{"id":"68a41bc3d920db50e4d53abf","text":"<p><strong>Would you like to receive email updates from us?</strong></p>","templateId":"68810f3cd920db50e4d53a05","purposeId":"6880efbdd920db50e4d539d1","defineOptions":true,"elementType":"RADIOBUTTON","mandatory":true,"allowMultipleSelection":false,"options":["Yes, send me all updates on email","Only send me important updates on email","No, I do not want to receive any emails"],"permissionTranslation":[{"language":"English","languageCode":"en","text":"<p><strong>Would you like to receive email updates from us?</strong></p>","options":["Yes, send me all updates on email","Only send me important updates on email","No, I do not want to receive any emails"]},{"language":"Hindi","languageCode":"hi","text":"<p><strong>क्या आप हमसे ईमेल अपडेट प्राप्त करना चाहेंगे?</strong></p>","options":["हाँ, मुझे सभी अपडेट ईमेल पर भेजें","मुझे केवल ईमेल पर ही महत्वपूर्ण अपडेट भेजें","नहीं, मैं कोई ईमेल प्राप्त नहीं करना चाहता"]},{"language":"Marathi","languageCode":"mr","text":"<p><strong>तुम्हाला आमच्याकडून ईमेल अपडेट्स मिळवायचे आहेत का?</strong></p>","options":["हो, मला सर्व अपडेट्स ईमेलवर पाठवा.","मला फक्त महत्वाचे अपडेट्स ईमेलवर पाठवा.","नाही, मला कोणतेही ईमेल मिळवायचे नाहीत."]},{"language":"Tamil","languageCode":"ta","text":"<p><strong>எங்களிடமிருந்து மின்னஞ்சல் புதுப்பிப்புகளைப் பெற விரும்புகிறீர்களா?</strong></p>","options":["ஆமாம், எல்லா புதுப்பிப்புகளையும் எனக்கு மின்னஞ்சலில் அனுப்பு.","முக்கியமான புதுப்பிப்புகளை மின்னஞ்சலில் மட்டும் எனக்கு அனுப்பு.","இல்லை, நான் எந்த மின்னஞ்சல்களையும் பெற விரும்பவில்லை."]}]},{"id":"68a41bc3d920db50e4d53ac0","text":"<p><strong>What level of data collection are you comfortable with?</strong></p>","templateId":"68810f3cd920db50e4d53a05","purposeId":"6880efbdd920db50e4d539d1","defineOptions":true,"elementType":"RADIOBUTTON","mandatory":true,"allowMultipleSelection":false,"options":["Full consent – collect and store all relevant data","Limited consent – only store what's necessary","No consent – do not store my data beyond this session"],"permissionTranslation":[{"language":"English","languageCode":"en","text":"<p><strong>What level of data collection are you comfortable with?</strong></p>","options":["Full consent – collect and store all relevant data","Limited consent – only store what's necessary","No consent – do not store my data beyond this session"]},{"language":"Hindi","languageCode":"hi","text":"<p><strong>आप डेटा संग्रहण के किस स्तर से सहज हैं?</strong></p>","options":["पूर्ण सहमति - सभी प्रासंगिक डेटा एकत्र करें और संग्रहीत करें","सीमित सहमति - केवल आवश्यक सामग्री ही संग्रहित करें","कोई सहमति नहीं - इस सत्र से आगे मेरा डेटा संग्रहीत न करें"]},{"language":"Marathi","languageCode":"mr","text":"<p><strong>डेटा संकलनाच्या कोणत्या पातळीबद्दल तुम्हाला समाधान वाटते?</strong></p>","options":["पूर्ण संमती - सर्व संबंधित डेटा गोळा आणि संग्रहित करा.","मर्यादित संमती - फक्त आवश्यक तेच साठवा","संमती नाही - या सत्राच्या पलीकडे माझा डेटा साठवू नका."]},{"language":"Tamil","languageCode":"ta","text":"<p><strong>எந்த அளவிலான தரவு சேகரிப்பு உங்களுக்கு வசதியாக இருக்கிறது?</strong></p>","options":["முழு ஒப்புதல் - தொடர்புடைய அனைத்து தரவையும் சேகரித்து சேமிக்கவும்.","வரையறுக்கப்பட்ட ஒப்புதல் - தேவையானதை மட்டும் சேமிக்கவும்.","ஒப்புதல் இல்லை - இந்த அமர்வுக்குப் பிறகு எனது தரவைச் சேமிக்க வேண்டாம்."]}]},{"id":"68a41bc3d920db50e4d53ac1","text":"<p><a href=\"https://www.starhealth.in/privacy-policy/\" title=\"https://www.starhealth.in/privacy-policy/\" target=\"_blank\"><strong>Please read the Privacy Policy</strong></a></p>","templateId":"68810f3cd920db50e4d53a05","purposeId":"6880efbdd920db50e4d539d1","defineOptions":true,"elementType":"CHECKBOX","mandatory":true,"allowMultipleSelection":false,"options":["I have read and understood the policy"],"permissionTranslation":[{"language":"English","languageCode":"en","text":"<p><a href=\"https://www.starhealth.in/privacy-policy/\" title=\"https://www.starhealth.in/privacy-policy/\" target=\"_blank\"><strong>Please read the Privacy Policy</strong></a></p>","options":["I have read and understood the policy"]},{"language":"Hindi","languageCode":"hi","text":"<p><a href=\"https://www.starhealth.in/privacy-policy/\" title=\"https://www.starhealth.in/privacy-policy/\" target=\"_blank\"><strong>कृपया प्राइवसी पॉलिसी पढ़े</strong></a></p>","options":["मैंने नीति पढ़ और समझ ली है"]},{"language":"Marathi","languageCode":"mr","text":"<p><a href=\"https://www.starhealth.in/privacy-policy/\" title=\"https://www.starhealth.in/privacy-policy/\" target=\"_blank\"><strong>कृपया गोपनीयता धोरण वाचा.</strong></a></p>","options":["मी धोरण वाचले आहे आणि मला ते समजले आहे."]},{"language":"Tamil","languageCode":"ta","text":"<p><a href=\"https://www.starhealth.in/privacy-policy/\" title=\"https://www.starhealth.in/privacy-policy/\" target=\"_blank\"><strong>தனியுரிமைக் கொள்கையைப் படிக்கவும்.</strong></a></p>","options":["நான் கொள்கையைப் படித்துப் புரிந்துகொண்டேன்."]}]}];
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
 
  fetch('https://oj6kmc.sqdataprivacy.com/cpm-api/consent/v1/createOrUpdateConsent', {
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
