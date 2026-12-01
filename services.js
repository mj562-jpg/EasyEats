const feedbackForm = document.querySelector("#feedback-form");
const feedbackMessage = document.querySelector("#feedback-message");

feedbackForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const feedback = new FormData(feedbackForm);
    const stars = feedback.get("stars");
    const deliveryRating = feedback.get("rating");

    feedbackMessage.textContent =
        `You selected ${stars}/5 for your overall experience ` +
        `and ${deliveryRating} for delivery. Thank you for your feedback.`;
});

const formHeading = document.querySelector("#form-heading")
formHeading.textContent="How did we do?"