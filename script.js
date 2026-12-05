
"use strict";

// ==========================================
// SMART OTP GENERATOR
// STAGE 04 + 05 + 06 + 07
// SECURE OTP, EXPIRY, CLIPBOARD & THEME
// ==========================================


// ==========================================
// GLOBAL VARIABLES
// ==========================================

let currentOTP = null;

let countdownInterval = null;

let expiryTime = null;

const OTP_VALIDITY = 30;

const THEME_STORAGE_KEY = "smartOTPTheme";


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

const themeToggle = document.getElementById("themeToggle");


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

    otpCode.textContent = "------";

    copyButton.disabled = true;

    otpMessage.textContent = "Your OTP has expired.";

    statusMessage.textContent =
        "OTP expired. Generate a new OTP to continue.";

    timer.textContent = "0s";

    timerBar.style.width = "0%";

}


// ==========================================
// GENERATE OTP BUTTON
// ==========================================

generateButton.addEventListener("click", function () {

    try {

        stopCountdown();

        currentOTP = generateSecureOTP();

        otpCode.textContent = currentOTP;

        copyButton.disabled = false;

        otpMessage.textContent =
            "Your secure OTP has been generated.";

        statusMessage.textContent =
            "OTP generated successfully. Validity: 30 seconds.";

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

    if (!currentOTP || expiryTime === null) {

        statusMessage.textContent =
            "Generate a valid OTP before copying.";

        return;

    }

    if (Date.now() >= expiryTime) {

        expireOTP();

        return;

    }

    const otpToCopy = currentOTP;

    try {

        await navigator.clipboard.writeText(otpToCopy);

        if (currentOTP !== otpToCopy || Date.now() >= expiryTime) {

            if (Date.now() >= expiryTime) {
                expireOTP();
            }

            return;

        }

        statusMessage.textContent =
            "OTP copied successfully!";

    } catch (error) {

        statusMessage.textContent =
            "Unable to copy OTP. Check browser clipboard permissions.";

    }

}


// ==========================================
// STAGE 06: COPY BUTTON EVENT
// ==========================================

copyButton.addEventListener("click", copyOTP);


// ==========================================
// STAGE 07: APPLY THEME
// ==========================================

function applyTheme(theme) {

    const selectedTheme = theme === "light" ? "light" : "dark";

    // Apply selected theme to the body
    document.body.setAttribute("data-theme", selectedTheme);

    // Update theme button icon and accessibility label
    if (selectedTheme === "dark") {

        themeToggle.textContent = "☀";

        themeToggle.setAttribute(
            "aria-label",
            "Switch to light theme"
        );

        themeToggle.setAttribute(
            "title",
            "Switch to light theme"
        );

    } else {

        themeToggle.textContent = "☾";

        themeToggle.setAttribute(
            "aria-label",
            "Switch to dark theme"
        );

        themeToggle.setAttribute(
            "title",
            "Switch to dark theme"
        );

    }

}


// ==========================================
// STAGE 07: LOAD SAVED THEME
// ==========================================

function loadTheme() {

    let savedTheme = "dark";

    try {

        const storedTheme = localStorage.getItem(THEME_STORAGE_KEY);

        if (storedTheme === "light" || storedTheme === "dark") {

            savedTheme = storedTheme;

        }

    } catch (error) {

        // Continue with dark theme if storage is unavailable

    }

    applyTheme(savedTheme);

}


// ==========================================
// STAGE 07: TOGGLE THEME
// ==========================================

function toggleTheme() {

    const currentTheme = document.body.getAttribute("data-theme");

    const newTheme = currentTheme === "dark" ? "light" : "dark";

    // Apply the new theme
    applyTheme(newTheme);

    // Save only the theme preference
    try {

        localStorage.setItem(THEME_STORAGE_KEY, newTheme);

    } catch (error) {

        statusMessage.textContent =
            "Theme changed, but your preference could not be saved.";

    }

}


// ==========================================
// STAGE 07: THEME BUTTON EVENT
// ==========================================

themeToggle.addEventListener("click", toggleTheme);


// ==========================================
// INITIALIZE THE APPLICATION
// ==========================================

loadTheme();
