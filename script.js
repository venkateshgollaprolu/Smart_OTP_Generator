
"use strict";

// ==========================================
// SMART OTP GENERATOR
// STAGE 04 + STAGE 05
// SECURE OTP GENERATION & EXPIRY TIMER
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

    // Update timer text
    timer.textContent = remainingTime + "s";

    // Update progress bar
    const progress = (remainingTime / OTP_VALIDITY) * 100;

    timerBar.style.width = progress + "%";


    // Check whether OTP has expired
    if (remainingTime <= 0) {

        expireOTP();

    }

}


// ==========================================
// STAGE 05: START COUNTDOWN
// ==========================================

function startCountdown() {

    // Stop any previous countdown
    stopCountdown();

    // Set expiry deadline
    expiryTime = Date.now() + OTP_VALIDITY * 1000;

    // Initial timer update
    updateCountdown();

    // Update countdown every second
    countdownInterval = setInterval(updateCountdown, 1000);

}


// ==========================================
// STAGE 05: EXPIRE OTP
// ==========================================

function expireOTP() {

    // Stop countdown
    stopCountdown();

    // Invalidate OTP
    currentOTP = null;

    expiryTime = null;

    // Hide expired OTP
    otpCode.textContent = "------";

    // Update messages
    otpMessage.textContent = "Your OTP has expired.";

    statusMessage.textContent =
        "OTP expired. Generate a new OTP to continue.";

    // Reset timer
    timer.textContent = "0s";

    timerBar.style.width = "0%";

}


// ==========================================
// GENERATE OTP BUTTON
// ==========================================

generateButton.addEventListener("click", function () {

    try {

        // Stop previous countdown
        stopCountdown();

        // Generate a new secure OTP
        currentOTP = generateSecureOTP();

        // Display OTP
        otpCode.textContent = currentOTP;

        // Update messages
        otpMessage.textContent =
            "Your secure OTP has been generated.";

        statusMessage.textContent =
            "OTP generated successfully. Validity: 30 seconds.";

        // Start 30-second countdown
        startCountdown();

    } catch (error) {

        // Stop countdown if generation fails
        stopCountdown();

        currentOTP = null;

        expiryTime = null;

        // Clear OTP display
        otpCode.textContent = "------";

        otpMessage.textContent = "Unable to generate OTP.";

        statusMessage.textContent = error.message;

        // Reset timer display
        timer.textContent = "30s";

        timerBar.style.width = "0%";

    }

});
