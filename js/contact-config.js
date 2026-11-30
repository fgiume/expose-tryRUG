/* EXPOSE Contact preview setting. Change enable_form to false for email-only mode. */
window.EXPOSE_CONTACT_CONFIG = { enable_form: true };
(function () {
  "use strict";
  var config = window.EXPOSE_CONTACT_CONFIG || {};
  var formPanel = document.getElementById("contact-form-panel");
  var emailPanel = document.getElementById("contact-email-panel");
  if (!formPanel || !emailPanel) return;
  var useForm = config.enable_form !== false;
  formPanel.hidden = !useForm;
  emailPanel.hidden = useForm;
})();
