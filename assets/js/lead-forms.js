(function () {
  var inFlightForms = new WeakSet();
  var submissionTokens = new WeakMap();
  var submittedFingerprints = new Map();

  function createSubmissionId() {
    if (window.crypto && typeof window.crypto.randomUUID === 'function') {
      return window.crypto.randomUUID();
    }
    return 'lead-' + Date.now() + '-' + Math.random().toString(36).slice(2, 10);
  }

  function getOrCreateToken(form) {
    if (!submissionTokens.has(form)) {
      submissionTokens.set(form, createSubmissionId());
    }
    return submissionTokens.get(form);
  }

  function resetTokenOnEdit(form) {
    if (form.dataset.leadListenersBound === 'true') return;
    form.dataset.leadListenersBound = 'true';
    var invalidate = function () {
      submissionTokens.set(form, createSubmissionId());
      clearFormError(form);
    };
    form.addEventListener('input', invalidate);
    form.addEventListener('change', invalidate);
  }

  function ensureErrorElement(form, statusEl) {
    var existing = form.querySelector('.form-error-alert');
    if (existing) return existing;

    var el = document.createElement('div');
    el.className = 'form-error-alert';
    el.setAttribute('role', 'alert');
    el.style.display = 'none';
    el.style.marginTop = '14px';
    el.style.padding = '12px 14px';
    el.style.borderRadius = '10px';
    el.style.border = '1px solid #FECDCA';
    el.style.background = '#FEF3F2';
    el.style.color = '#B42318';
    el.style.fontSize = '13px';
    el.style.lineHeight = '1.5';

    if (statusEl && statusEl.parentNode === form) {
      form.insertBefore(el, statusEl);
    } else {
      form.appendChild(el);
    }
    return el;
  }

  function showFormError(form, statusEl, message) {
    if (statusEl) statusEl.style.display = 'none';
    var errEl = ensureErrorElement(form, statusEl);
    errEl.textContent = message;
    errEl.style.display = 'block';
    errEl.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  }

  function clearFormError(form) {
    var errEl = form.querySelector('.form-error-alert');
    if (errEl) {
      errEl.textContent = '';
      errEl.style.display = 'none';
    }
  }

  function setSubmittingState(form, isSubmitting) {
    var btn = form.querySelector('button[type="submit"], input[type="submit"]');
    if (!btn) return;
    if (isSubmitting) {
      if (!btn.dataset.originalLabel) {
        btn.dataset.originalLabel = btn.textContent;
      }
      btn.disabled = true;
      btn.setAttribute('aria-busy', 'true');
      btn.textContent = 'Submitting...';
    } else {
      btn.disabled = false;
      btn.removeAttribute('aria-busy');
      if (btn.dataset.originalLabel) {
        btn.textContent = btn.dataset.originalLabel;
      }
    }
  }

  window.submitWatsBuyLead = async function submitWatsBuyLead(options) {
    var form = options.form;
    var statusEl = options.statusEl;
    var formName = options.formName;
    var fields = options.fields || {};
    var onSuccess = options.onSuccess;

    if (!form) return;
    resetTokenOnEdit(form);
    clearFormError(form);

    if (inFlightForms.has(form)) {
      return;
    }

    var fingerprint = JSON.stringify({ formName: formName, fields: fields });
    if (submittedFingerprints.get(form) === fingerprint) {
      showFormError(
        form,
        statusEl,
        'This form has already been submitted with the same details. Update a field if you need to send a new request.'
      );
      return;
    }

    if (window.location.protocol === 'file:') {
      showFormError(
        form,
        statusEl,
        'Unable to submit when viewing as a local file. Please open the website through the configured web server so your submission can be saved.'
      );
      return;
    }

    var endpoint = (window.WATSBUY_LEADS_ENDPOINT || '/api/leads');
    var submissionId = getOrCreateToken(form);

    inFlightForms.add(form);
    setSubmittingState(form, true);

    try {
      var response = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          formName: formName,
          pageUrl: window.location.href,
          submissionId: submissionId,
          fields: fields
        })
      });

      var rawText = await response.text();
      var data = {};
      var isJson = false;
      var trimmed = rawText ? rawText.trim() : '';
      if (trimmed) {
        try {
          var parsed = JSON.parse(trimmed);
          if (parsed && typeof parsed === 'object') {
            data = parsed;
            isJson = true;
          }
        } catch (_) {
          isJson = false;
        }
      }

      if (!response.ok || !isJson || !data.ok) {
        var errMsg;
        if (!isJson && (response.status === 404 || response.status === 405 || response.status === 501 || response.ok)) {
          errMsg =
            'Configuration error: The server-side Google Sheets endpoint (' +
            endpoint +
            ') is not active on this host (HTTP ' +
            response.status +
            '). A static server such as http-server cannot execute /api/leads—run the Node backend (node server.js) or deploy a serverless /api/leads endpoint. Your entered details have been kept.';
        } else {
          errMsg =
            data.error ||
            'Configuration or server error (HTTP ' +
              response.status +
              '): Unable to save your submission to Google Sheets right now. Your entered details have been kept—please try again.';
        }
        showFormError(form, statusEl, errMsg);
        return;
      }

      submittedFingerprints.set(form, fingerprint);
      submissionTokens.set(form, createSubmissionId());

      if (typeof onSuccess === 'function') {
        onSuccess(data);
      }
    } catch (_) {
      showFormError(
        form,
        statusEl,
        'Network error while saving your submission. Your entered details have been kept—please try again.'
      );
    } finally {
      inFlightForms.delete(form);
      setSubmittingState(form, false);
    }
  };
})();

