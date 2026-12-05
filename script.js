
"use strict";

// ==========================================
// SMART OTP GENERATOR
// STAGE 04 + 05 + 06
// SECURE GENERATION, EXPIRY & CLIPBOARD
// ==========================================


// ==========================================
// GLOBAL VARIABLES
// ==========================================

let currentOTP = null;

let countdownInterval = null;

let expiryTime = null;

const OTP_VALIDITY = 30;


// ==========================================
// DOM ELEMENTS
// ==========================================

const generateButton = document.getElementById("generateButton");

const copyButton = document.getElementById("copyButton");

const otpCode = document.getElementById("otpCode");

const otpMessage = document.getElementById("otpMessage");

const statusMessage = document.getElementById("statusMessage");

const timer = document.getElementById("timer");

const timerBar = document.getElementById("timerBar");


// ==========================================
// STAGE 04: SECURE OTP GENERATION
// ==========================================

function generateSecureOTP() {

    if (!window.crypto || !window.crypto.getRandomValues) {
        throw new Error("Secure random generation is not supported.");
    }

    const range = 1000000;

    const max = 0x100000000;

    const limit = max - (max % range);

    const randomValues = new Uint32Array(1);

    let randomNumber;

    do {

        window.crypto.getRandomValues(randomValues);

        randomNumber = randomValues[0];

    } while (randomNumber >= limit);

    return String(randomNumber % range).padStart(6, "0");
}


// ==========================================
// STAGE 05: STOP COUNTDOWN
// ==========================================

function stopCountdown() {

    if (countdownInterval !== null) {

        clearInterval(countdownInterval);

        countdownInterval = null;

    }

}


// ==========================================
// STAGE 05: UPDATE COUNTDOWN
// ==========================================

function updateCountdown() {

    if (!currentOTP || expiryTime === null) {
        return;
    }

    const remainingTime = Math.max(
        0,
        Math.ceil((expiryTime - Date.now()) / 1000)
    );

    timer.textContent = remainingTime + "s";

    const progress = (remainingTime / OTP_VALIDITY) * 100;

    timerBar.style.width = progress + "%";

    if (remainingTime <= 0) {

        expireOTP();

    }

}


// ==========================================
// STAGE 05: START COUNTDOWN
// ==========================================

function startCountdown() {

    stopCountdown();

    expiryTime = Date.now() + OTP_VALIDITY * 1000;

    updateCountdown();

    countdownInterval = setInterval(updateCountdown, 1000);

}


// ==========================================
// STAGE 05 + 06: EXPIRE OTP
// ==========================================

function expireOTP() {

    stopCountdown();

    currentOTP = null;

    expiryTime = null;

    // Hide expired OTP
    otpCode.textContent = "------";

    // Disable copy button
    copyButton.disabled = true;

    // Update messages
    otpMessage.textContent = "Your OTP has expired.";

    statusMessage.textContent =
        "OTP expired. Generate a new OTP to continue.";

    // Reset timer and progress bar
    timer.textContent = "0s";

    timerBar.style.width = "0%";

}


// ==========================================
// GENERATE OTP BUTTON
// ==========================================

generateButton.addEventListener("click", function () {

    try {

        stopCountdown();

        // Generate secure OTP
        currentOTP = generateSecureOTP();

        // Display OTP
        otpCode.textContent = currentOTP;

        // Enable copy button
        copyButton.disabled = false;

        // Update messages
        otpMessage.textContent =
            "Your secure OTP has been generated.";

        statusMessage.textContent =
            "OTP generated successfully. Validity: 30 seconds.";

        // Start countdown
        startCountdown();

    } catch (error) {

        stopCountdown();

        currentOTP = null;

        expiryTime = null;

        otpCode.textContent = "------";

        copyButton.disabled = true;

        otpMessage.textContent = "Unable to generate OTP.";

        statusMessage.textContent = error.message;

        timer.textContent = "30s";

        timerBar.style.width = "0%";

    }

});


// ==========================================
// STAGE 06: COPY OTP FUNCTION
// ==========================================

async function copyOTP() {

    // Check whether a valid OTP exists
    if (!currentOTP || expiryTime === null) {

        statusMessage.textContent =
            "Generate a valid OTP before copying.";

        return;

    }

    // Check whether OTP has already expired
    if (Date.now() >= expiryTime) {

        expireOTP();

        return;

    }

    // Keep a copy of the current OTP
    const otpToCopy = currentOTP;

    try {

        // Copy OTP using Clipboard API
        await navigator.clipboard.writeText(otpToCopy);

        // Confirm the same OTP is still active
        if (currentOTP !== otpToCopy || Date.now() >= expiryTime) {

            if (Date.now() >= expiryTime) {
                expireOTP();
            }

            return;

        }

        // Success notification
        statusMessage.textContent =
            "OTP copied successfully!";

    } catch (error) {

        // Clipboard error handling
        statusMessage.textContent =
            "Unable to copy OTP. Check browser clipboard permissions.";

    }

}


// ==========================================
// STAGE 06: COPY BUTTON EVENT
// ==========================================

copyButton.addEventListener("click", copyOTP);
