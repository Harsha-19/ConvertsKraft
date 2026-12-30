export {};

const toggleBtn = document.querySelector<HTMLButtonElement>('[data-brief-toggle]');
const closeBtn = document.querySelector<HTMLButtonElement>('[data-brief-close]');
const panel = document.querySelector<HTMLElement>('[data-brief-panel]');
const contactSection = document.getElementById('contact');
const auditCtas = Array.from(document.querySelectorAll<HTMLAnchorElement>('[data-audit-cta]'));
const form = document.querySelector<HTMLFormElement>('[data-audit-form]');
const submitBtn = form?.querySelector<HTMLButtonElement>('[data-submit-btn]');
const submitLabel = form?.querySelector<HTMLElement>('[data-submit-label]');
const statusEl = form?.querySelector<HTMLElement>('[data-form-status]');

const nameInput = form?.querySelector<HTMLInputElement>('#audit-name');
const replyInput = form?.querySelector<HTMLInputElement>('#audit-reply');
const linkInput = form?.querySelector<HTMLInputElement>('#audit-link');
const messageInput = form?.querySelector<HTMLTextAreaElement>('#audit-message');
const botcheckInput = form?.querySelector<HTMLInputElement>('input[name="botcheck"]');

const nameError = form?.querySelector<HTMLElement>('#error-name');
const replyError = form?.querySelector<HTMLElement>('#error-reply');
const linkError = form?.querySelector<HTMLElement>('#error-link');
const messageError = form?.querySelector<HTMLElement>('#error-message');

const reducedMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
let isSubmitting = false;
let successResetTimer: number | null = null;

function clearSubmitSuccess() {
  if (successResetTimer !== null) {
    window.clearTimeout(successResetTimer);
    successResetTimer = null;
  }
  if (!submitBtn) return;
  submitBtn.classList.remove('is-success');
  submitBtn.removeAttribute('aria-label');
  if (submitLabel) submitLabel.textContent = 'Send Brief';
}

function showSubmitSuccess() {
  if (!submitBtn) return;
  clearSubmitSuccess();
  submitBtn.classList.add('is-success');
  submitBtn.setAttribute('aria-label', 'Brief sent successfully');
  successResetTimer = window.setTimeout(() => {
    clearSubmitSuccess();
  }, 3500);
}

function triggerFieldShake(input: HTMLInputElement | HTMLTextAreaElement | null | undefined) {
  if (!input || reducedMotionQuery.matches) return;
  const field = input.closest<HTMLElement>('.form-field');
  if (!field) return;
  field.classList.remove('is-shaking');
  // Force reflow so consecutive invalid submits replay the shake cleanly
  void field.offsetWidth;
  field.classList.add('is-shaking');
  field.addEventListener(
    'animationend',
    () => {
      field.classList.remove('is-shaking');
    },
    { once: true }
  );
}

function openPanel(focusField = true) {
  if (!panel || !toggleBtn) return;
  panel.hidden = false;
  toggleBtn.setAttribute('aria-expanded', 'true');
  if (focusField) {
    nameInput?.focus({ preventScroll: true });
  }
}

function closePanel() {
  if (!panel || !toggleBtn) return;
  clearSubmitSuccess();
  panel.hidden = true;
  toggleBtn.setAttribute('aria-expanded', 'false');
  toggleBtn.focus();
}

toggleBtn?.addEventListener('click', () => {
  if (!panel) return;
  if (panel.hidden) {
    openPanel(true);
  } else {
    closePanel();
  }
});

closeBtn?.addEventListener('click', closePanel);

// Every "Request Audit" / "Request Free Audit" CTA opens the form directly and focuses Name
auditCtas.forEach((cta) => {
  cta.addEventListener('click', (event) => {
    event.preventDefault();
    openPanel(false);
    contactSection?.scrollIntoView({
      behavior: reducedMotionQuery.matches ? 'auto' : 'smooth',
      block: 'start',
    });
    window.setTimeout(() => {
      nameInput?.focus({ preventScroll: true });
    }, reducedMotionQuery.matches ? 0 : 320);
  });
});

// Direct link to #contact opens the form automatically
if (window.location.hash === '#contact') {
  openPanel(false);
}

function setFieldError(
  input: HTMLInputElement | HTMLTextAreaElement | null | undefined,
  errorEl: HTMLElement | null | undefined,
  message: string
) {
  if (!input || !errorEl) return;
  if (message) {
    input.setAttribute('aria-invalid', 'true');
    errorEl.textContent = message;
    errorEl.hidden = false;
  } else {
    input.removeAttribute('aria-invalid');
    errorEl.textContent = '';
    errorEl.hidden = true;
  }
}

function setStatus(kind: 'success' | 'error' | 'clear', message = '') {
  if (!statusEl) return;
  if (kind === 'clear') {
    statusEl.hidden = true;
    statusEl.textContent = '';
    statusEl.className = 'form-status';
    statusEl.setAttribute('role', 'status');
    return;
  }
  statusEl.hidden = false;
  statusEl.textContent = message;
  statusEl.className = `form-status ${kind === 'success' ? 'is-success' : 'is-error'}`;
  statusEl.setAttribute('role', kind === 'error' ? 'alert' : 'status');
}

function isValidHttpUrl(raw: string): boolean {
  try {
    const parsed = new URL(raw);
    return parsed.protocol === 'https:' || parsed.protocol === 'http:';
  } catch {
    return false;
  }
}

function isValidReplyContact(raw: string): boolean {
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  if (emailPattern.test(raw)) return true;
  const digitsOnly = raw.replace(/[^\d]/g, '');
  return digitsOnly.length >= 7 && digitsOnly.length <= 15;
}

function validateForm(): boolean {
  const nameVal = nameInput?.value.trim() || '';
  const replyVal = replyInput?.value.trim() || '';
  const linkVal = linkInput?.value.trim() || '';
  const msgVal = messageInput?.value.trim() || '';

  let firstInvalid: HTMLElement | null = null;

  if (nameVal.length < 2) {
    setFieldError(nameInput, nameError, 'Enter your name (at least 2 characters).');
    triggerFieldShake(nameInput);
    firstInvalid = firstInvalid || nameInput || null;
  } else {
    setFieldError(nameInput, nameError, '');
  }

  if (!replyVal) {
    setFieldError(replyInput, replyError, 'Enter an email address or WhatsApp number so we can reply.');
    triggerFieldShake(replyInput);
    firstInvalid = firstInvalid || replyInput || null;
  } else if (!isValidReplyContact(replyVal)) {
    setFieldError(replyInput, replyError, 'Enter a valid email address or phone/WhatsApp number (7–15 digits).');
    triggerFieldShake(replyInput);
    firstInvalid = firstInvalid || replyInput || null;
  } else {
    setFieldError(replyInput, replyError, '');
  }

  if (!linkVal) {
    setFieldError(linkInput, linkError, 'Enter a link to your channel or website.');
    triggerFieldShake(linkInput);
    firstInvalid = firstInvalid || linkInput || null;
  } else if (!isValidHttpUrl(linkVal)) {
    setFieldError(linkInput, linkError, 'Enter a full URL starting with https:// or http://.');
    triggerFieldShake(linkInput);
    firstInvalid = firstInvalid || linkInput || null;
  } else {
    setFieldError(linkInput, linkError, '');
  }

  if (msgVal.length < 10) {
    setFieldError(messageInput, messageError, 'Share a short note on what you need (at least 10 characters).');
    triggerFieldShake(messageInput);
    firstInvalid = firstInvalid || messageInput || null;
  } else {
    setFieldError(messageInput, messageError, '');
  }

  if (firstInvalid) {
    firstInvalid.focus();
    return false;
  }
  return true;
}

// Clear field error (and any prior success tick) on input
nameInput?.addEventListener('input', () => {
  clearSubmitSuccess();
  if (nameInput.value.trim().length >= 2) setFieldError(nameInput, nameError, '');
});
replyInput?.addEventListener('input', () => {
  clearSubmitSuccess();
  if (isValidReplyContact(replyInput.value.trim())) setFieldError(replyInput, replyError, '');
});
linkInput?.addEventListener('input', () => {
  clearSubmitSuccess();
  if (isValidHttpUrl(linkInput.value.trim())) setFieldError(linkInput, linkError, '');
});
messageInput?.addEventListener('input', () => {
  clearSubmitSuccess();
  if (messageInput.value.trim().length >= 10) setFieldError(messageInput, messageError, '');
});

form?.addEventListener('submit', async (event) => {
  event.preventDefault();
  if (isSubmitting) return;

  setStatus('clear');

  // Silently abort honeypot triggers without showing success
  if (botcheckInput?.checked) {
    return;
  }

  if (!validateForm()) {
    return;
  }

  const configured = form.dataset.formConfigured === 'true';
  const accessKey = form.dataset.formToken || '';
  const endpoint = form.dataset.formEndpoint || 'https://api.web3forms.com/submit';
  const subject = form.dataset.formSubject || 'New Free Audit Brief — ConvertsKraft';

  if (!configured || !accessKey) {
    setStatus(
      'error',
      'Online form delivery is currently offline. Your brief was not sent — please reach out via Instagram (@convertskraft).'
    );
    return;
  }

  isSubmitting = true;
  clearSubmitSuccess();
  if (submitBtn) {
    submitBtn.disabled = true;
    submitBtn.setAttribute('aria-busy', 'true');
  }
  if (submitLabel) {
    submitLabel.textContent = 'Sending Brief...';
  }

  const payload = {
    access_key: accessKey,
    subject,
    from_name: 'ConvertsKraft Portfolio',
    name: nameInput?.value.trim() || '',
    reply_contact: replyInput?.value.trim() || '',
    link: linkInput?.value.trim() || '',
    message: messageInput?.value.trim() || '',
    botcheck: false,
  };

  try {
    const response = await fetch(endpoint, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify(payload),
    });

    let data: { success?: boolean; message?: string } | null = null;
    try {
      data = await response.json();
    } catch {
      data = null;
    }

    if (response.ok && data?.success === true) {
      form.reset();
      setFieldError(nameInput, nameError, '');
      setFieldError(replyInput, replyError, '');
      setFieldError(linkInput, linkError, '');
      setFieldError(messageInput, messageError, '');
      showSubmitSuccess();
      setStatus(
        'success',
        'Brief received. We will review your link and reply to the contact you shared.'
      );
    } else {
      const serverMessage =
        data?.message && typeof data.message === 'string'
          ? ` ${data.message}`
          : '';
      setStatus(
        'error',
        `Submission could not be completed (status ${response.status}).${serverMessage} Your brief was not sent — please try again.`
      );
    }
  } catch {
    setStatus(
      'error',
      'Connection error — your brief was not sent. Please check your connection and try again.'
    );
  } finally {
    isSubmitting = false;
    if (submitBtn) {
      submitBtn.disabled = false;
      submitBtn.removeAttribute('aria-busy');
      if (!submitBtn.classList.contains('is-success') && submitLabel) {
        submitLabel.textContent = 'Send Brief';
      }
    }
  }
});
