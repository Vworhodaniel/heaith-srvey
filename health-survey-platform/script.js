document.getElementById('surveyForm').addEventListener('submit', function(event) {
    event.preventDefault();

    const name = document.getElementById('name').value;
    const age = document.getElementById('age').value;
    const gender = document.getElementById('gender').value;
    const healthStatus = document.querySelector('input[name="healthStatus"]:checked').value;
    const healthIssues = document.getElementById('healthIssues').value;
    const additionalQuestions = document.getElementById('additionalQuestions').value;
    const imageUpload = document.getElementById('imageUpload').files[0];

    const submissionData = {
        name,
        age,
        gender,
        healthStatus,
        healthIssues,
        additionalQuestions
    };

    const responses = JSON.parse(localStorage.getItem('surveyResponses')) || [];
    responses.push(submissionData);
    localStorage.setItem('surveyResponses', JSON.stringify(responses));

    if (imageUpload) {
        const reader = new FileReader();
        reader.onload = function(e) {
            submissionData.image = e.target.result; // Store base64 image
            displayResults(submissionData);
        };
        reader.readAsDataURL(imageUpload);
    } else {
        displayResults(submissionData);
    }

    document.getElementById('surveyForm').reset();
});

function displayResults(data) {
    const resultsDiv = document.getElementById('results');
    resultsDiv.innerHTML = `
        <h2>Survey Results</h2>
        <p>Name: ${data.name}</p>
        <p>Age: ${data.age}</p>
        <p>Gender: ${data.gender}</p>
        <p>Health Status: ${data.healthStatus}</p>
        <p>Health Issues: ${data.healthIssues}</p>
        <p>Additional Questions: ${data.additionalQuestions}</p>
         ''}
    `;
    resultsDiv.classList.remove('hidden');  // Make the results visible
}

// Existing code...

document.getElementById('sendChat').addEventListener('click', function() {
    const chatInput = document.getElementById('chatInput');
    const message = chatInput.value.trim();

    if (message) {
        // Display user message
        displayChatMessage(message, 'user');
        chatInput.value = '';

        // Simulate provider response (you can replace this with real logic)
        setTimeout(() => {
            const providerResponse = "Thank you for your message. How can I assist you further?";
            displayChatMessage(providerResponse, 'provider');
        }, 1000); // Simulate a delay for the provider's response
    }
});

function displayChatMessage(message, sender) {
    const chatWindow = document.getElementById('chatWindow');
    const messageDiv = document.createElement('div');
    messageDiv.classList.add('chat-message', sender);
    messageDiv.innerText = message;
    chatWindow.appendChild(messageDiv);
    chatWindow.scrollTop = chatWindow.scrollHeight; // Scroll to the bottom
}