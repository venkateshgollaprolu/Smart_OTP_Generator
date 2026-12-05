# 🔐 Smart OTP Generator

A modern, responsive six-digit OTP generator built using HTML, CSS and JavaScript.

Generate cryptographically secure random OTPs, copy them instantly and monitor their validity with a 30-second countdown timer.

## ✨ Features

- **Secure OTP Generation:** Uses the Web Crypto API (`crypto.getRandomValues()`).
- **Six-Digit OTP:** Generates a fixed-length six-digit OTP, including leading zeros.
- **30-Second Countdown:** Displays the remaining OTP validity.
- **OTP Expiry:** Automatically invalidates expired OTPs.
- **Clipboard Support:** Copy active OTPs with one click.
- **Notifications:** Displays success and error messages.
- **Dark & Light Themes:** Switch between two visual themes.
- **Theme Persistence:** Remembers the selected theme using Local Storage.
- **Responsive Design:** Supports desktop, tablet and mobile devices.

## 🛠️ Technologies Used

| Technology | Purpose |
|---|---|
| HTML5 | Application structure |
| CSS3 | Styling, glassmorphism and responsive design |
| JavaScript | OTP generation and application logic |
| Web Crypto API | Cryptographically secure random number generation |
| Clipboard API | Copy OTP functionality |
| Local Storage | Save theme preference |
| GitHub Pages | Website hosting |

## 📸 Project Screenshots

### Desktop Interface

**Dark Mode**

![Desktop Dark Mode](desktop-dark.png)

**Light Mode**

![Desktop Light Mode](desktop-light.png)

### Mobile Interface

**Dark Mode**

![Mobile Dark Mode](mobile-dark.jpeg)

**Light Mode**

![Mobile Light Mode](mobile-light.jpeg)


## 📁 Project Structure

```text
smart-otp-generator/
│
├── index.html
├── style.css
├── script.js
└── README.md
```

## ⚙️ How It Works

1. Click **Generate OTP** to create a six-digit code.
2. The application starts a 30-second countdown.
3. Click **Copy OTP** to copy the active code.
4. When the countdown reaches zero, the OTP becomes invalid.
5. Generate a new OTP to continue.

## 🔒 Security Considerations

- Uses the Web Crypto API instead of `Math.random()`.
- Uses rejection sampling to avoid modulo bias.
- Preserves leading zeros in OTP codes.
- Does not save generated OTPs in Local Storage.
- Prevents copying expired OTPs.
- Requires a secure browser context for Web Crypto and Clipboard API functionality.

**Note:** This is an educational client-side project. Production authentication systems should generate, deliver, expire and verify OTPs on a secure backend server.

## 📱 Responsive Compatibility

Designed and tested for:

- Desktop computers
- Laptops
- Tablets
- Mobile phones

## 🚀 Deployment

This project can be hosted using GitHub Pages.

1. Open the repository on GitHub.
2. Navigate to **Settings → Pages**.
3. Under **Build and deployment**, select **Deploy from a branch**.
4. Select the `main` branch.
5. Select the `/ (root)` folder.
6. Click **Save**.
7. Wait for GitHub Pages to publish the website.

## 👨‍💻 Author

**Venkatesh Gollaprolu**

BSc Computer Science Student | Aspiring Software Developer

## 📄 License

This project is intended for educational and portfolio purposes.
