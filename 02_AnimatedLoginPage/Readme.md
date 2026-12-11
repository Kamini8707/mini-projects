# Sliding Sign In / Sign Up Form

A responsive, modern authentication UI built with pure HTML5 and CSS3. It features a smooth sliding overlay panel that toggles between **Sign In** and **Sign Up** states without requiring any JavaScript.

## Features

- **Zero JavaScript Required:** Uses a hidden `<input type="checkbox">` and CSS sibling combinators (`:checked ~`) to drive all sliding transitions.
- **Smooth Transitions:** Animated `transform`, `opacity`, and `border-radius` morphing between forms.
- **Social Login Placeholders:** Pre-styled icon buttons for Google, Facebook, GitHub, and LinkedIn via Font Awesome.
- **Clean Typography & Palette:** Styled with Google Fonts (`Montserrat`) and a warm orange linear gradient theme.

## Project Structure

```text
├── index.html   # Markup for Sign In, Sign Up, and sliding overlay panels
├── style.css    # Layout, gradient styling, and :checked transition rules
└── README.md    # Project documentation
