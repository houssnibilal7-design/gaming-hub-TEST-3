/**
 * GAMING HUB MA - Authentication & Validation System (Moroccan Darija)
 * Fully responsive, modern client-side validation & tab switching system.
 */

document.addEventListener('DOMContentLoaded', () => {
  initAuthTabs();
  initPasswordToggles();
  initLiveValidation();
  initPasswordStrengthMeter();
  initFormSubmissions();
  initForgotModal();
});

/* ==========================================
   1. TAB SWITCHER (Login <-> Register)
   ========================================== */
function initAuthTabs() {
  const tabBtns = document.querySelectorAll('.auth-tab-btn');
  const slider = document.querySelector('.auth-tab-slider');
  const loginForm = document.getElementById('login-form');
  const registerForm = document.getElementById('register-form');

  if (!tabBtns.length || !loginForm || !registerForm) return;

  tabBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const targetTab = btn.getAttribute('data-tab');

      // Update Active Buttons
      tabBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      // Move Animated Slider Accent
      if (targetTab === 'register') {
        slider.style.transform = 'translateX(-100%)';
        loginForm.classList.remove('active');
        setTimeout(() => {
          loginForm.style.display = 'none';
          registerForm.style.display = 'block';
          setTimeout(() => registerForm.classList.add('active'), 20);
        }, 200);
      } else {
        slider.style.transform = 'translateX(0%)';
        registerForm.classList.remove('active');
        setTimeout(() => {
          registerForm.style.display = 'none';
          loginForm.style.display = 'block';
          setTimeout(() => loginForm.classList.add('active'), 20);
        }, 200);
      }
    });
  });
}

// Function to switch tabs programmatically from external links
function switchAuthTab(tabName) {
  const btn = document.querySelector(`.auth-tab-btn[data-tab="${tabName}"]`);
  if (btn) btn.click();
}

/* ==========================================
   2. SHOW / HIDE PASSWORD TOGGLE
   ========================================== */
function initPasswordToggles() {
  const toggleBtns = document.querySelectorAll('.toggle-password-btn');

  toggleBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      const targetId = btn.getAttribute('data-target');
      const input = document.getElementById(targetId);
      const icon = btn.querySelector('i');

      if (input) {
        if (input.type === 'password') {
          input.type = 'text';
          icon.className = 'fa-solid fa-eye-slash';
          btn.setAttribute('title', 'إخفاء كلمة السر');
        } else {
          input.type = 'password';
          icon.className = 'fa-solid fa-eye';
          btn.setAttribute('title', 'إظهار كلمة السر');
        }
      }
    });
  });
}

/* ==========================================
   3. MOROCCAN DARIJA VALIDATION LOGIC
   ========================================== */

// Email regex pattern
const EMAIL_REGEX = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

/**
 * Validate Email input
 */
function validateEmailInput(input) {
  const val = input.value.trim();
  const group = input.closest('.form-group');
  const msgEl = group.querySelector('.validation-message');

  if (!val) {
    showFieldError(group, msgEl, 'عافاك دخل البريد الإلكتروني ديالك.');
    return false;
  } else if (!EMAIL_REGEX.test(val)) {
    showFieldError(group, msgEl, 'البريد الإلكتروني ما صحيحش. خاص يكون بحال: name@example.com');
    return false;
  } else {
    showFieldSuccess(group, msgEl, 'ممتاز! البريد الإلكتروني صحيح.');
    return true;
  }
}

/**
 * Validate Password input
 */
function validatePasswordInput(input, isRegistration = false) {
  const val = input.value;
  const group = input.closest('.form-group');
  const msgEl = group.querySelector('.validation-message');

  if (!val) {
    showFieldError(group, msgEl, 'عافاك دخل كلمة السر.');
    return false;
  } else if (val.length < 6) {
    showFieldError(group, msgEl, 'كلمة السر خاص يكون فيها 6 ديال الحروف أو الأرقام على الأقل.');
    return false;
  } else {
    showFieldSuccess(group, msgEl, isRegistration ? 'كلمة السر مقبولة.' : '');
    return true;
  }
}

/**
 * Validate Full Name input
 */
function validateFullNameInput(input) {
  const val = input.value.trim();
  const group = input.closest('.form-group');
  const msgEl = group.querySelector('.validation-message');

  if (!val) {
    showFieldError(group, msgEl, 'عافاك دخل الاسم الكامل ديالك.');
    return false;
  } else if (val.length < 3) {
    showFieldError(group, msgEl, 'الاسم الكامل خاص يكون فيه 3 ديال الحروف على الأقل.');
    return false;
  } else {
    showFieldSuccess(group, msgEl, '');
    return true;
  }
}

/**
 * Validate Confirm Password input
 */
function validateConfirmPasswordInput(input) {
  const val = input.value;
  const originalPass = document.getElementById('reg-password').value;
  const group = input.closest('.form-group');
  const msgEl = group.querySelector('.validation-message');

  if (!val) {
    showFieldError(group, msgEl, 'عافاك عاود دخل كلمة السر للتأكيد.');
    return false;
  } else if (val !== originalPass) {
    showFieldError(group, msgEl, 'كلمات السر ما متطابقينش! تأكد منها عافاك.');
    return false;
  } else {
    showFieldSuccess(group, msgEl, 'كلمات السر متطابقة!');
    return true;
  }
}

/**
 * Helpers to display field error or success
 */
function showFieldError(group, msgEl, text) {
  group.classList.remove('success');
  group.classList.add('error');
  if (msgEl) {
    msgEl.innerHTML = `<i class="fa-solid fa-circle-exclamation"></i> <span>${text}</span>`;
  }
}

function showFieldSuccess(group, msgEl, text = '') {
  group.classList.remove('error');
  group.classList.add('success');
  if (msgEl) {
    if (text) {
      msgEl.innerHTML = `<i class="fa-solid fa-circle-check"></i> <span>${text}</span>`;
    } else {
      msgEl.innerHTML = '';
    }
  }
}

function clearFieldState(group, msgEl) {
  group.classList.remove('error', 'success');
  if (msgEl) msgEl.innerHTML = '';
}

/**
 * Attach real-time input listeners
 */
function initLiveValidation() {
  // Login Inputs
  const loginEmail = document.getElementById('login-email');
  const loginPass = document.getElementById('login-password');

  if (loginEmail) {
    loginEmail.addEventListener('input', () => validateEmailInput(loginEmail));
    loginEmail.addEventListener('blur', () => validateEmailInput(loginEmail));
  }
  if (loginPass) {
    loginPass.addEventListener('input', () => validatePasswordInput(loginPass));
    loginPass.addEventListener('blur', () => validatePasswordInput(loginPass));
  }

  // Register Inputs
  const regName = document.getElementById('reg-fullname');
  const regEmail = document.getElementById('reg-email');
  const regPass = document.getElementById('reg-password');
  const regConfirm = document.getElementById('reg-confirm-password');

  if (regName) {
    regName.addEventListener('input', () => validateFullNameInput(regName));
    regName.addEventListener('blur', () => validateFullNameInput(regName));
  }
  if (regEmail) {
    regEmail.addEventListener('input', () => validateEmailInput(regEmail));
    regEmail.addEventListener('blur', () => validateEmailInput(regEmail));
  }
  if (regPass) {
    regPass.addEventListener('input', () => {
      validatePasswordInput(regPass, true);
      if (regConfirm.value) validateConfirmPasswordInput(regConfirm);
    });
  }
  if (regConfirm) {
    regConfirm.addEventListener('input', () => validateConfirmPasswordInput(regConfirm));
    regConfirm.addEventListener('blur', () => validateConfirmPasswordInput(regConfirm));
  }
}

/* ==========================================
   4. PASSWORD STRENGTH METER
   ========================================== */
function initPasswordStrengthMeter() {
  const regPass = document.getElementById('reg-password');
  const strengthWrap = document.querySelector('.password-strength-wrap');
  const strengthFill = document.querySelector('.password-strength-fill');
  const strengthText = document.querySelector('.password-strength-text');

  if (!regPass || !strengthWrap || !strengthFill || !strengthText) return;

  regPass.addEventListener('input', () => {
    const val = regPass.value;

    if (!val) {
      strengthWrap.style.display = 'none';
      return;
    }

    strengthWrap.style.display = 'block';
    const score = calculatePasswordStrength(val);

    if (score <= 1) {
      strengthFill.style.width = '25%';
      strengthFill.style.backgroundColor = '#ff4757';
      strengthText.textContent = 'قوة كلمة السر: ضعيفة بزاف';
      strengthText.style.color = '#ff4757';
    } else if (score === 2) {
      strengthFill.style.width = '50%';
      strengthFill.style.backgroundColor = '#ffa502';
      strengthText.textContent = 'قوة كلمة السر: متوسطة';
      strengthText.style.color = '#ffa502';
    } else if (score === 3) {
      strengthFill.style.width = '75%';
      strengthFill.style.backgroundColor = '#1e90ff';
      strengthText.textContent = 'قوة كلمة السر: جيدة';
      strengthText.style.color = '#1e90ff';
    } else {
      strengthFill.style.width = '100%';
      strengthFill.style.backgroundColor = '#2ed573';
      strengthText.textContent = 'قوة كلمة السر: ممتازة وقوية جداً';
      strengthText.style.color = '#2ed573';
    }
  });
}

function calculatePasswordStrength(pass) {
  let score = 0;
  if (pass.length >= 6) score++;
  if (pass.length >= 10) score++;
  if (/[A-Z]/.test(pass) && /[a-z]/.test(pass)) score++;
  if (/[0-9]/.test(pass) && /[^A-Za-z0-9]/.test(pass)) score++;
  return score;
}

/* ==========================================
   5. FORM SUBMISSION & BACKEND HANDLERS
   ========================================== */
function initFormSubmissions() {
  const loginForm = document.getElementById('login-form');
  const registerForm = document.getElementById('register-form');

  if (loginForm) {
    loginForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      
      const emailInput = document.getElementById('login-email');
      const passInput = document.getElementById('login-password');
      const rememberCheckbox = document.getElementById('login-remember');

      const isEmailValid = validateEmailInput(emailInput);
      const isPassValid = validatePasswordInput(passInput);

      if (!isEmailValid || !isPassValid) {
        showDarijaToast('خطأ فالدخول', 'عافاك تأكد من المعلومات اللي دخلتي وسقم الخطأ.', 'error');
        return;
      }

      const payload = {
        email: emailInput.value.trim(),
        password: passInput.value,
        remember: rememberCheckbox ? rememberCheckbox.checked : false
      };

      const submitBtn = loginForm.querySelector('.auth-submit-btn');
      setBtnLoading(submitBtn, true);

      try {
        // Backend API Simulation (Replace with actual fetch request)
        const response = await simulateBackendApiCall('/api/auth/login', payload);

        setBtnLoading(submitBtn, false);

        if (response.success) {
          showDarijaToast('مرحبا بك!', `تم تسجيل الدخول بنجاح. مرحبا بيك أسي ${response.user.name || ''}`, 'success');
          
          // Save session token or redirect
          localStorage.setItem('gh_user_session', JSON.stringify(response.user));

          setTimeout(() => {
            window.location.href = 'index.html';
          }, 1500);
        } else {
          showDarijaToast('فشل الدخول', response.message || 'البريد الإلكتروني أو كلمة السر غير صحيحة.', 'error');
        }
      } catch (err) {
        setBtnLoading(submitBtn, false);
        showDarijaToast('خطأ فالسيرفر', 'وقع مشكل فالاتصال، عاود حاول مرة أخرى.', 'error');
      }
    });
  }

  if (registerForm) {
    registerForm.addEventListener('submit', async (e) => {
      e.preventDefault();

      const nameInput = document.getElementById('reg-fullname');
      const emailInput = document.getElementById('reg-email');
      const passInput = document.getElementById('reg-password');
      const confirmInput = document.getElementById('reg-confirm-password');
      const termsInput = document.getElementById('reg-terms');

      const isNameValid = validateFullNameInput(nameInput);
      const isEmailValid = validateEmailInput(emailInput);
      const isPassValid = validatePasswordInput(passInput, true);
      const isConfirmValid = validateConfirmPasswordInput(confirmInput);

      if (termsInput && !termsInput.checked) {
        showDarijaToast('ملاحظة', 'خاصك توافق على الشروط والأحكام باش تكمّل.', 'error');
        return;
      }

      if (!isNameValid || !isEmailValid || !isPassValid || !isConfirmValid) {
        showDarijaToast('خطأ فالمعلومات', 'عافاك صلح الأخطاء المبينة فـ الفورم.', 'error');
        return;
      }

      const payload = {
        fullName: nameInput.value.trim(),
        email: emailInput.value.trim(),
        password: passInput.value
      };

      const submitBtn = registerForm.querySelector('.auth-submit-btn');
      setBtnLoading(submitBtn, true);

      try {
        // Backend API Simulation (Replace with actual fetch request)
        const response = await simulateBackendApiCall('/api/auth/register', payload);

        setBtnLoading(submitBtn, false);

        if (response.success) {
          showDarijaToast('مبروك عليك!', 'تم إنشاء الحساب ديالك بنجاح! نتقلو لتسجيل الدخول...', 'success');

          setTimeout(() => {
            registerForm.reset();
            switchAuthTab('login');
            // Auto fill login email for convenience
            document.getElementById('login-email').value = payload.email;
          }, 1800);
        } else {
          showDarijaToast('فشل إنشاء الحساب', response.message || 'هاد البريد الإلكتروني مسجل عنا من قبل.', 'error');
        }
      } catch (err) {
        setBtnLoading(submitBtn, false);
        showDarijaToast('خطأ فالاتصال', 'وقع مشكل فالاتصال بالسيرفر، عاود حاول.', 'error');
      }
    });
  }
}

function setBtnLoading(btn, isLoading) {
  if (!btn) return;
  if (isLoading) {
    btn.classList.add('loading');
    btn.disabled = true;
  } else {
    btn.classList.remove('loading');
    btn.disabled = false;
  }
}

/**
 * Clean Async Backend API Mock helper
 * Easy to replace with actual fetch('/api/...', { method: 'POST', body: JSON.stringify(data) })
 */
function simulateBackendApiCall(endpoint, data) {
  return new Promise((resolve) => {
    setTimeout(() => {
      if (endpoint.includes('login')) {
        const emailLower = (data.email || '').toLowerCase().trim();
        if (emailLower === 'gaming.hub.ma@gmail.com') {
          if (data.password === 'http://localhost:8000/') {
            resolve({
              success: true,
              user: { name: 'Admin GAMING HUB', email: 'gaming.hub.ma@gmail.com', role: 'admin' },
              token: 'jwt_admin_token_8000'
            });
          } else {
            resolve({
              success: false,
              message: 'كلمة السر غير صحيحة لحساب الإدارة.'
            });
          }
        } else {
          // Regular User Login
          resolve({
            success: true,
            user: { name: data.email.split('@')[0], email: data.email, role: 'user' },
            token: 'jwt_user_token_123456'
          });
        }
      } else if (endpoint.includes('register')) {
        resolve({
          success: true,
          message: 'تم التسجيل بنجاح'
        });
      } else {
        resolve({
          success: true
        });
      }
    }, 1200);
  });
}

/* ==========================================
   6. FORGOT PASSWORD MODAL
   ========================================== */
function initForgotModal() {
  const modalOverlay = document.getElementById('forgot-modal');
  const openBtn = document.getElementById('open-forgot-modal');
  const closeBtn = document.getElementById('close-forgot-modal');
  const forgotForm = document.getElementById('forgot-form');

  if (openBtn && modalOverlay) {
    openBtn.addEventListener('click', (e) => {
      e.preventDefault();
      modalOverlay.classList.add('active');
    });
  }

  if (closeBtn && modalOverlay) {
    closeBtn.addEventListener('click', () => {
      modalOverlay.classList.remove('active');
    });
  }

  if (modalOverlay) {
    modalOverlay.addEventListener('click', (e) => {
      if (e.target === modalOverlay) {
        modalOverlay.classList.remove('active');
      }
    });
  }

  if (forgotForm) {
    forgotForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      const emailInput = document.getElementById('forgot-email');
      const isEmailValid = validateEmailInput(emailInput);

      if (!isEmailValid) return;

      const submitBtn = forgotForm.querySelector('.auth-submit-btn');
      setBtnLoading(submitBtn, true);

      setTimeout(() => {
        setBtnLoading(submitBtn, false);
        modalOverlay.classList.remove('active');
        showDarijaToast('تم الإرسال!', 'صيفتنا ليك رابط إعادة تعيين كلمة السر فـ الإيميل ديالك.', 'info');
      }, 1000);
    });
  }
}

/* ==========================================
   7. MOROCCAN DARIJA TOAST SYSTEM
   ========================================== */
function showDarijaToast(title, message, type = 'info') {
  let container = document.querySelector('.darija-toast-container');
  if (!container) {
    container = document.createElement('div');
    container.className = 'darija-toast-container';
    document.body.appendChild(container);
  }

  const icons = {
    success: 'fa-solid fa-circle-check',
    error: 'fa-solid fa-triangle-exclamation',
    info: 'fa-solid fa-circle-info'
  };

  const toast = document.createElement('div');
  toast.className = `darija-toast ${type}`;
  toast.innerHTML = `
    <div class="darija-toast-icon">
      <i class="${icons[type] || icons.info}"></i>
    </div>
    <div class="darija-toast-content">
      <div class="darija-toast-title">${title}</div>
      <div class="darija-toast-desc">${message}</div>
    </div>
  `;

  container.appendChild(toast);

  // Trigger animation
  requestAnimationFrame(() => {
    toast.classList.add('show');
  });

  // Auto Dismiss after 4s
  setTimeout(() => {
    toast.classList.remove('show');
    setTimeout(() => toast.remove(), 400);
  }, 4000);
}
