import { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';

const PHOTO_URL = '/portfolio_pic.jpeg'; 

const COMMANDS = {
  'help': `Available commands:
  <span class="highlight">whoami</span>    - Display user profile and core stack
  <span class="highlight">ls</span>        - List all active engineering projects
  <span class="highlight">contact</span>   - Show communication protocols
  <span class="highlight">clear</span>     - Clear the terminal output
  <span class="highlight">sudo</span>      - Request elevated privileges`,
            
  'whoami': `<div style="display: flex; gap: 25px; align-items: flex-start; margin-top: 15px; flex-wrap: wrap; margin-bottom: 25px; background: rgba(0, 255, 0, 0.03); padding: 20px; border-radius: 8px; border: 1px dashed rgba(0, 255, 0, 0.2);">
    <img src="${PHOTO_URL}" alt="Aphiwe" style="width: 140px; height: 140px; object-fit: cover; border-radius: 4px; border: 1px solid var(--text-color); filter: sepia(30%) hue-rotate(70deg) brightness(1.1) contrast(1.1); box-shadow: var(--glow-green);" />
    <div style="line-height: 1.8;">
      <span class="highlight">Aphiwe Mntambo</span> @ <span class="highlight">ubuntu-server</span>
      -------------------------
      <span class="highlight">OS:</span>      Proxmox / Linux (Kali/Ubuntu)
      <span class="highlight">Host:</span>    Cape Town, South Africa
      <span class="highlight">Status:</span>  Computer Science @ UWC
      <span class="highlight">Role:</span>    Software Engineer / Systems Architect
      
      <span class="highlight" style="display: block; margin-top: 10px;">[ CORE STACK ]</span>
      <span style="color: var(--prompt-color);">Frontend:</span>  Flutter, React Native, Vanilla JS
      <span style="color: var(--prompt-color);">Backend:</span>   Python, PostgreSQL, Supabase
      <span style="color: var(--prompt-color);">Systems:</span>   Docker, Proxmox, Network Sec
    </div>
  </div>`,

  'ls': `<div style="margin-bottom: 25px;">
  <span class="highlight" style="font-size: 1.1em; letter-spacing: 2px;">[ ENGINEERING_PROJECTS ]</span><br><br>
drwxr-xr-x  2 aphiwe  admin  <span class="highlight">Shadow-Comm</span> 
  ↳ Secure mobile chat architecture featuring active E2E encryption.

drwxr-xr-x  2 aphiwe  admin  <span class="highlight">GoMed_Pulop</span> 
  ↳ Full-stack medical application utilizing Python/PostgreSQL backend routing.

drwxr-xr-x  2 aphiwe  admin  <span class="highlight">Dark_Note_Production</span> 
  ↳ Serverless Node.js API integration. <a href="https://dark-note-production.mntambolabs.co.za/" target="_blank" class="link">[View demo]</a>

drwxr-xr-x  2 aphiwe  admin  <span class="highlight">Memory_Application</span> 
  ↳ Custom DOM media parsing engine. <a href="https://photoa1bum.netlify.app/" target="_blank" class="link">[View demo]</a>

drwxr-xr-x  2 aphiwe  admin  <span class="highlight">Scrapbook_Mag</span> 
  ↳ Vanilla JS 3D CSS rendering engine. <a href="https://scrapbookmag.netlify.app/" target="_blank" class="link">[View demo]</a>
</div>`,

  'contact': `<div style="margin-bottom: 20px;">
  <span class="highlight" style="font-size: 1.1em; letter-spacing: 2px;">[ SECURE_CHANNELS ]</span><br><br>
Email:    <a href="mailto:sizwe9574@gmail.com" class="link">sizwe9574@gmail.com</a>
GitHub:   <a href="https://github.com/aphiwe120" target="_blank" class="link">github.com/aphiwe120</a>
LinkedIn: <a href="https://www.linkedin.com/in/aphiwe-mntambo-286724374" target="_blank" class="link">Aphiwe Mntambo</a>
</div>`
};

const BOOT_SEQUENCE = [
  "Initiating secure connection... [OK]",
  "Bypassing proxy nodes... [OK]",
  "Establishing root access... [OK]",
  "Welcome to the terminal of Aphiwe Siyabulela Sizwe Mntambo.",
  "Executing automated portfolio deployment script..."
];

export default function App() {
  const [history, setHistory] = useState([]);
  const [inputValue, setInputValue] = useState('');
  const [isAutoTyping, setIsAutoTyping] = useState(true);
  
  const bottomRef = useRef(null);
  const inputRef = useRef(null);

  // Reusable sleep timer
  const sleep = (ms) => new Promise(resolve => setTimeout(resolve, ms));

  useEffect(() => {
    const runCinematicSequence = async () => {
      for (let i = 0; i < BOOT_SEQUENCE.length; i++) {
        setHistory(prev => [...prev, { id: `boot-${i}`, type: 'output', content: BOOT_SEQUENCE[i] }]);
        await sleep(250);
      }
      await sleep(500);

      const simulateCommand = async (cmd) => {
        for (let i = 1; i <= cmd.length; i++) {
          setInputValue(cmd.slice(0, i));
          await sleep(100); 
        }
        await sleep(300); 
        setInputValue('');
        setHistory(prev => [
          ...prev, 
          { id: Date.now() + Math.random(), type: 'input', content: cmd },
          { id: Date.now() + Math.random(), type: 'output', content: COMMANDS[cmd] }
        ]);
        await sleep(1500); 
      };

      await simulateCommand('whoami');
      await simulateCommand('ls');
      await simulateCommand('contact');

      setIsAutoTyping(false);
    };

    runCinematicSequence();
  }, []);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [history, inputValue]);

  // Notice: This function is now async to handle the Easter egg timing
  const handleCommand = async (e) => {
    if (isAutoTyping) {
      e.preventDefault();
      return; 
    }

    if (e.key === 'Enter') {
      const cmd = inputValue.trim();
      const lowerCmd = cmd.toLowerCase();
      const newHistory = [...history, { id: Date.now(), type: 'input', content: cmd }];

      if (lowerCmd === 'clear') {
        setHistory([]);
        setInputValue('');
      } else if (lowerCmd === '') {
        setHistory(newHistory);
        setInputValue('');
      } 
      // === THE EASTER EGG ===
      else if (lowerCmd === 'rm -rf /' || lowerCmd === 'sudo rm -rf /') {
        setInputValue('');
        setIsAutoTyping(true); // Lock the terminal
        setHistory(newHistory);
        
        await sleep(400);
        setHistory(prev => [...prev, { 
          id: Date.now() + 1, 
          type: 'error', 
          content: `<div style="border: 2px dashed #ff5f56; padding: 15px; margin: 15px 0; text-align: center; background: rgba(255, 95, 86, 0.1);">
            <span style="font-size: 1.5em; font-weight: bold; letter-spacing: 2px;">[ NICE TRY, RECRUITER ]</span><br/>
            UNAUTHORIZED ROOT DELETION ATTEMPT DETECTED
          </div>` 
        }]);

        await sleep(1200);
        setHistory(prev => [...prev, { id: Date.now() + 2, type: 'output', content: "Initiating reverse trace on your IP address..." }]);
        await sleep(800);
        setHistory(prev => [...prev, { id: Date.now() + 3, type: 'output', content: "Resolving proxy nodes... [OK]" }]);
        await sleep(800);
        setHistory(prev => [...prev, { id: Date.now() + 4, type: 'output', content: "Extracting recruiter geolocation data... [OK]" }]);
        await sleep(1500);
        setHistory(prev => [...prev, { 
          id: Date.now() + 5, 
          type: 'output', 
          content: `<span style="color: #ffbd2e; font-weight: bold;">Just kidding. But seriously, hire me. Type 'help' to continue.</span>` 
        }]);

        setIsAutoTyping(false); // Unlock the terminal
      } 
      // =======================
      else if (lowerCmd.startsWith('sudo')) {
        setHistory([...newHistory, { id: Date.now() + 1, type: 'error', content: `[SECURITY ALERT] aphiwe is not in the sudoers file. This incident will be reported.` }]);
        setInputValue('');
      } else if (COMMANDS[lowerCmd]) {
        setHistory([...newHistory, { id: Date.now() + 1, type: 'output', content: COMMANDS[lowerCmd] }]);
        setInputValue('');
      } else {
        setHistory([...newHistory, { id: Date.now() + 1, type: 'error', content: `bash: ${cmd}: command not found` }]);
        setInputValue('');
      }
    }
  };

  return (
    <div className="os-window" onClick={() => inputRef.current?.focus()}>
      <div className="os-header">
        <div className="os-dots">
          <div className="dot red"></div>
          <div className="dot yellow"></div>
          <div className="dot green"></div>
        </div>
        <div className="os-title">aphiwe@ubuntu-server: ~</div>
      </div>

      <div className="terminal-content">
        {history.map((item) => (
          <motion.div
            key={item.id}
            initial={{ opacity: 0, x: -5 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.2 }}
            style={{ marginBottom: '15px' }}
          >
            {item.type === 'input' && (
              <div><span className="prompt-text">guest@aphiwe:~$</span> {item.content}</div>
            )}
            {item.type === 'output' && (
              <div dangerouslySetInnerHTML={{ __html: item.content }} style={{ whiteSpace: 'pre-wrap' }} />
            )}
            {item.type === 'error' && (
              <div dangerouslySetInnerHTML={{ __html: item.content }} style={{ color: '#ff5f56', fontWeight: 'bold', whiteSpace: 'pre-wrap' }} />
            )}
          </motion.div>
        ))}

        <div style={{ display: 'flex', alignItems: 'center', marginTop: '10px' }}>
          <span className="prompt-text">guest@aphiwe:~$</span>
          <input
            ref={inputRef}
            type="text"
            value={inputValue}
            onChange={(e) => { if (!isAutoTyping) setInputValue(e.target.value) }}
            onKeyDown={handleCommand}
            readOnly={isAutoTyping}
            autoFocus
            autoComplete="off"
            spellCheck="false"
          />
          {isAutoTyping && (
            <motion.span 
              animate={{ opacity: [1, 0] }} 
              transition={{ repeat: Infinity, duration: 0.8 }}
              style={{ width: '8px', height: '16px', background: 'var(--text-color)', display: 'inline-block', marginLeft: '2px', boxShadow: 'var(--glow-green)' }}
            />
          )}
        </div>
        <div ref={bottomRef} />
      </div>
    </div>
  );
}