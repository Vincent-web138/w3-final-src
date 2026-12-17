import emailjs from "@emailjs/browser";
import sfxEnvoiUrl from "./assets/audio/effet_succes.mp3";

const formulaire = document.querySelector("#contact-form");
const retour = document.querySelector("#form-status");

if (formulaire && retour) {
  emailjs.init({ publicKey: "3em_sgGoaNFKBtLTz" });

  const SERVICE_ID = "service_izzxen9";
  const TEMPLATE_ID = "template_2jj10l8";
  const bouton = formulaire.querySelector("button[type='submit']");

  const sfxEnvoi = new Audio(sfxEnvoiUrl);
  sfxEnvoi.volume = 0.5;

  formulaire.addEventListener("submit", (event) => {
    event.preventDefault();
    if (bouton) bouton.disabled = true;

    const templateParams = {
      user_name: formulaire.user_name.value,
      user_email: formulaire.user_email.value,
      message: formulaire.message.value,
    };

    emailjs
      .send(SERVICE_ID, TEMPLATE_ID, templateParams)
      .then(() => {
        sfxEnvoi.currentTime = 0;
        sfxEnvoi.play().catch(() => {});

        retour.className = "alert alert-success";
        retour.textContent = "Merci ! Votre message a bien été envoyé.";
        formulaire.reset();
      })
      .catch(() => {
        retour.className = "alert alert-error";
        retour.textContent =
          "Oups ! L'envoi a échoué. Veuillez réessayer plus tard.";
      })
      .finally(() => {
        if (bouton) bouton.disabled = false;
      });
  });
}
