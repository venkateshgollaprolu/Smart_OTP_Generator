
"use strict";

// ==========================================
// SMART OTP GENERATOR
// STAGE 04: SECURE OTP GENERATION
// ==========================================

// Store the currently generated OTP
let currentOTP = null;


// ==========================================
// SECURE OTP GENERATION FUNCTION
// ==========================================

function generateSecureOTP() {

    // Check whether Web Crypto API is supported
    if (!window.crypto || !window.crypto.getRandomValues) {
        throw new Error("Secure random generation is not supported.");
    }

    // Total possible six-digit combinations
    const range = 1000000;

    // Total possible values of a 32-bit unsigned integer
    const max = 0x100000000;

    // Calculate rejection threshold to avoid modulo bias
    const limit = max - (max % range);

    const randomValues = new Uint32Array(1);

    let randomNumber;

    do {

        // Generate a cryptographically secure random number
        window.crypto.getRandomValues(randomValues);

        randomNumber = randomValues[0];

    } while (randomNumber >= limit);

    // Convert into a six-digit string
    return String(randomNumber % range).padStart(6, "0");
}


// ==========================================
// GENERATE OTP BUTTON
// ==========================================

const generateButton = document.getElementById("generateButton");

const otpCode = document.getElementById("otpCode");

const otpMessage = document.getElementById("otpMessage");

const statusMessage = document.getElementById("statusMessage");


generateButton.addEventListener("click", function () {

    try {

        // Generate a new secure OTP
        currentOTP = generateSecureOTP();

        // Display the generated OTP
        otpCode.textContent = currentOTP;

        // Update messages
        otpMessage.textContent = "Your secure OTP has been generated.";

        statusMessage.textContent = "OTP generated successfully. Validity: 30 seconds.";

    } catch (error) {

        // Clear OTP if generation fails
        currentOTP = null;

        otpCode.textContent = "------";

        otpMessage.textContent = "Unable to generate OTP.";

        statusMessage.textContent = error.message;

    }

});

