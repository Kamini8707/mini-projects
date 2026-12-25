# Personal Portfolio Website

A clean, responsive personal portfolio website built using **HTML5** and **CSS3** to showcase skills, testimonials, and contact details with smooth scrolling navigation.

## Features

- **Responsive Navbar:** Quick links to GitHub, LinkedIn, and Email. On smaller screens (`≤ 600px`), link labels collapse to icons for a compact mobile layout.
- **Hero / Intro Section:** Personal introduction, profile image, and anchor buttons that smoothly scroll to the Skills, Testimony, and Contact sections.
- **Skills Section:** Flex-wrapped skill cards displaying icons for HTML, CSS, JavaScript, React, and Node.
- **Testimony Section:** Displays a featured testimonial with a circular profile image and quote.
- **Contact Section:** Two-column layout featuring a brief message alongside a styled contact form (Name, Email, Message).
- **Smooth Scrolling:** Enabled globally via CSS (`scroll-behavior: smooth`).
- **Mobile & Tablet Friendly:** Media queries at `740px` and `600px` stack multi-column sections vertically and adjust spacing and font sizes.

## Tech Stack

- **HTML5**
- **CSS3** (Flexbox, Media Queries)
- **Google Fonts** — [Poppins](https://fonts.google.com/specimen/Poppins)
- **Font Awesome** — Icons for navigation and section buttons

## Project Structure

```text
04_Portfolio_Website/
├── images/
│   ├── profile1.webp
│   ├── html-logo.webp
│   ├── css-logo.webp
│   ├── javascript-logo.webp
│   ├── react-logo.webp
│   ├── node-logo.webp
│   └── testimony.webp
├── index.html
├── style.css
└── README.md

```
Getting Started
Clone the repository

Bash
git clone [https://github.com/Kamini8707/mini-projects.git](https://github.com/Kamini8707/mini-projects.git)
Navigate to the project folder

Bash
cd mini-projects/04_Portfolio_Website
Open in browser
Open index.html directly in your browser, or use the Live Server extension in VS Code for automatic reloading while editing.

Customization
Personal Info: Update the heading, bio, and social links (GitHub, LinkedIn, Email) inside index.html.

Images: Replace the files in the images/ folder with your own photos and skill icons.

Colors & Fonts: Adjust accent colors (#4a76ee), background (#eeeff1), and text colors (#1a1c20) in style.css.

Contact Form: Currently static HTML/CSS—connect it to a backend or a service like Formspree / EmailJS to receive submissions.

Author
Kamini Prajapati — GitHub
