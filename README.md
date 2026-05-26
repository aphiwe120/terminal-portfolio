# aphiwe@ubuntu-server:~$ 

A cinematic, fully interactive terminal-themed developer portfolio built with React and Vite. 

Designed to bypass standard web templates, this portfolio leverages custom CSS filtering, Framer Motion for buttery-smooth DOM manipulation, and asynchronous React state to simulate an authentic command-line environment.

![Terminal Preview](public/your-photo.jpg) *<- Note: Replace this path with an actual screenshot of your UI later*

### Live Deployment
🚀 **[mntambolabs.co.za](https://mntambolabs.co.za)** (Hosted on Vercel)

---

## ⚡ Core Features

* **Cinematic Boot Sequence:** The application mounts with an autonomous, asynchronous typing sequence that greets the user, executes initial commands, and dynamically renders the UI before unlocking user input.
* **Authentic OS Styling:** Features a custom CSS-driven glass-morphism OS window, glowing phosphor text shadows, and a subtle CRT scanline overlay.
* **Interactive Command Parser:** A custom JavaScript logic engine that reads user input, maps it to complex HTML string outputs, and handles edge-case errors (`bash: command not found`).
* **Command History Navigation:** Full support for `ArrowUp` and `ArrowDown` keystrokes to cycle through previously executed commands, mimicking authentic bash history behavior.
* **Dynamic Media Filtering:** Renders standard profile imagery through inline CSS filters (sepia, hue-rotate, brightness) to seamlessly match the terminal's visual matrix.
* **Security Easter Eggs:** Includes custom hardcoded responses for unauthorized privilege escalation (`sudo`) and a cinematic reverse-trace sequence for malicious deletion attempts (`rm -rf /`).

---

## 🛠️ Technical Stack

* **Frontend Framework:** React 18
* **Build Tool:** Vite (For zero-config, lightning-fast HMR and optimized production builds)
* **Animation:** Framer Motion (Handling entry/exit DOM animations and the autonomous cursor)
* **Styling:** Pure CSS (No Tailwind or UI libraries. Custom scrollbars, text-selection, and CSS variables)

---

## 💻 Local Execution

To run this environment locally:

1. **Clone the repository:**
   ```bash
   git clone [https://github.com/aphiwe120/terminal-portfolio.git](https://github.com/aphiwe120/terminal-portfolio.git)