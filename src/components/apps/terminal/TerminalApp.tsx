"use client";

import React, { useState, useEffect, useRef } from "react";
import { useTerminalStore, TerminalLine } from "@/stores/terminal-store";
import { PERSONAL_INFO, PROJECTS, SKILLS, SYSTEM_DETAILS, SOCIALS, AMBASSADOR_ROLES } from "@/data/portfolio-data";

export const TerminalApp: React.FC = () => {
  const { lines, history, historyIndex, currentDir, addLine, addLines, clearLines, addHistory, setHistoryIndex } = useTerminalStore();
  const [input, setInput] = useState("");
  const terminalEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  // Auto-scroll to bottom of terminal
  useEffect(() => {
    terminalEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [lines]);

  const handleTerminalClick = () => {
    inputRef.current?.focus();
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      const command = input.trim();
      if (command) {
        processCommand(command);
      }
      setInput("");
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      if (history.length > 0) {
        const nextIndex = historyIndex > 0 ? historyIndex - 1 : 0;
        setHistoryIndex(nextIndex);
        setInput(history[nextIndex]);
      }
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      if (history.length > 0) {
        const nextIndex = historyIndex < history.length - 1 ? historyIndex + 1 : history.length;
        setHistoryIndex(nextIndex);
        if (nextIndex === history.length) {
          setInput("");
        } else {
          setInput(history[nextIndex]);
        }
      }
    }
  };

  const processCommand = (cmd: string) => {
    // Add input to history
    addHistory(cmd);
    
    // Add line displaying command prompt
    addLine({ text: `dr-d@workspace:${currentDir}$ ${cmd}`, type: "input" });

    const lowerCmd = cmd.toLowerCase().trim();
    const parts = lowerCmd.split(" ");
    const primaryCmd = parts[0];

    switch (primaryCmd) {
      case "help":
        addLines([
          { text: "Available commands:", type: "success" },
          { text: "  whoami       - Identify the system owner", type: "output" },
          { text: "  skills       - View technical skillset competencies", type: "output" },
          { text: "  projects     - View software projects list", type: "output" },
          { text: "  education    - Display university credentials", type: "output" },
          { text: "  experience   - Display professional background milestones", type: "output" },
          { text: "  resume       - View resume profile overview", type: "output" },
          { text: "  contact      - Display communication contact details", type: "output" },
          { text: "  socials      - Print links to connected profiles", type: "output" },
          { text: "  achievements - List student ambassador awards", type: "output" },
          { text: "  neofetch     - Display beautiful system details", type: "output" },
          { text: "  motivation   - Print a developer inspiration quote", type: "output" },
          { text: "  clear        - Clear console history buffer", type: "output" },
          { text: "  sudo hire shaurya - Run administrator onboarding script", type: "output" },
          { text: "", type: "output" }
        ]);
        break;
      
      case "clear":
        clearLines();
        break;
      
      case "whoami":
        addLines([
          { text: `Name: ${PERSONAL_INFO.name}`, type: "output" },
          { text: `Title: ${PERSONAL_INFO.subtitle}`, type: "output" },
          { text: `Location: ${PERSONAL_INFO.address}`, type: "output" },
          { text: PERSONAL_INFO.about.intro, type: "output" },
          { text: "", type: "output" }
        ]);
        break;

      case "skills":
        const skillLines: TerminalLine[] = [];
        SKILLS.forEach((cat) => {
          skillLines.push({ text: `[${cat.category}]`, type: "success" });
          cat.items.forEach((skill) => {
            const barLength = Math.round((skill.level ?? 80) / 10);
            const bar = "█".repeat(barLength) + "░".repeat(10 - barLength);
            skillLines.push({ text: `  ${skill.skill_name.padEnd(15)} : [${bar}] ${skill.level}%`, type: "output" });
          });
        });
        skillLines.push({ text: "", type: "output" });
        addLines(skillLines);
        break;

      case "projects":
        const projLines: TerminalLine[] = [];
        PROJECTS.forEach((proj) => {
          projLines.push({ text: `* ${proj.title}`, type: "success" });
          projLines.push({ text: `  Description: ${proj.description}`, type: "output" });
          projLines.push({ text: `  Tech: ${proj.techStack?.join(", ") ?? "React"}`, type: "output" });
          projLines.push({ text: `  GitHub: ${proj.github}`, type: "output" });
          projLines.push({ text: `  URL: ${proj.link}`, type: "output" });
          projLines.push({ text: "", type: "output" });
        });
        addLines(projLines);
        break;

      case "education":
        addLines([
          { text: `University: ${PERSONAL_INFO.education.university}`, type: "success" },
          { text: `Degree:     ${PERSONAL_INFO.education.degree}`, type: "output" },
          { text: `Timeline:   ${PERSONAL_INFO.education.timeline}`, type: "output" },
          { text: `Courses:    ${PERSONAL_INFO.education.courses.join(", ")}`, type: "output" },
          { text: "", type: "output" }
        ]);
        break;

      case "experience":
        const expLines: TerminalLine[] = [];
        expLines.push({ text: "[Professional Milestones]", type: "success" });
        PERSONAL_INFO.education.certifications.forEach((cert) => {
          expLines.push({ text: `  - Certified: ${cert}`, type: "output" });
        });
        expLines.push({ text: "", type: "output" });
        addLines(expLines);
        break;

      case "resume":
        addLines([
          { text: "Opening Resume viewer section... Type 'sudo hire shaurya' to proceed.", type: "success" },
          { text: "You can download the PDF version of Shaurya's resume at: /resume.pdf", type: "output" },
          { text: "", type: "output" }
        ]);
        break;

      case "contact":
        addLines([
          { text: `Email:   ${SOCIALS.email}`, type: "success" },
          { text: `Discord: ${SOCIALS.discord}`, type: "output" },
          { text: "Type email message using Mail application in dock.", type: "output" },
          { text: "", type: "output" }
        ]);
        break;

      case "socials":
        addLines([
          { text: `GitHub:    ${SOCIALS.github}`, type: "output" },
          { text: `LinkedIn:  ${SOCIALS.linkedin}`, type: "output" },
          { text: `Instagram: ${SOCIALS.instagram}`, type: "output" },
          { text: `Twitter:   ${SOCIALS.twitter}`, type: "output" },
          { text: "", type: "output" }
        ]);
        break;

      case "achievements":
        const achLines: TerminalLine[] = [];
        achLines.push({ text: "[Ambassador Appointments]", type: "success" });
        AMBASSADOR_ROLES.forEach((role) => {
          achLines.push({ text: `  * ${role.title} (${role.company})`, type: "output" });
        });
        achLines.push({ text: "", type: "output" });
        addLines(achLines);
        break;

      case "neofetch":
        addLines([
          {
            text: `
    /\\_/\\          dr-d@workspace
   ( o.o )         --------------
    > ^ <          OS: Dr-D OS Dehradun Peak
   /     \\         Host: Shaurya's MacBook Pro
  |  | |  |        Kernel: NextJS-v15.0.0
   \\_|_/           Uptime: 23 mins
                   Resolution: 1920x1080
                   DE: Aqua Workspace
                   WM: Antigravity-Manager
                   Shell: zsh 5.9
                   CPU: Apple M3 Max (8 cores)
                   Memory: 16 GB DDR5
`,
            type: "neofetch"
          },
          { text: "", type: "output" }
        ]);
        break;

      case "motivation":
        const quotes = [
          "The best way to predict the future is to invent it. - Alan Kay",
          "Simplicity is the soul of efficiency. - Austin Freeman",
          "Make it simple, but significant. - Don Draper",
          "Talk is cheap. Show me the code. - Linus Torvalds"
        ];
        const randomQuote = quotes[Math.floor(Math.random() * quotes.length)];
        addLines([
          { text: `"${randomQuote}"`, type: "success" },
          { text: "", type: "output" }
        ]);
        break;

      case "sudo":
        if (parts[1] === "hire" && parts[2] === "shaurya") {
          addLines([
            { text: "Executing high-privilege recruitment script...", type: "success" },
            { text: "Connecting to dr-d secure mail API...", type: "output" },
            { text: "Success! Shaurya's calendar schedule has been updated with your request.", type: "success" },
            { text: "A welcome message is ready to be typed in the Mail app. Open Mail to execute.", type: "output" },
            { text: "", type: "output" }
          ]);
        } else {
          addLines([
            { text: "Command 'sudo' requires valid command options: try 'sudo hire shaurya'", type: "error" },
            { text: "", type: "output" }
          ]);
        }
        break;

      default:
        addLines([
          { text: `zsh: command not found: ${primaryCmd}. Type 'help' to see list of available commands.`, type: "error" },
          { text: "", type: "output" }
        ]);
        break;
    }
  };

  return (
    <div
      onClick={handleTerminalClick}
      className="w-full h-full bg-[#0a0a0f] text-neutral-200 p-4 font-mono text-xs flex flex-col justify-between select-text cursor-text"
    >
      {/* Scrollable Output Logs */}
      <div className="flex-1 overflow-auto flex flex-col gap-1 pr-2">
        {lines.map((line, idx) => {
          let colorClass = "text-neutral-300";
          if (line.type === "input") colorClass = "text-indigo-400 font-bold";
          else if (line.type === "error") colorClass = "text-rose-500 font-medium";
          else if (line.type === "success") colorClass = "text-emerald-400 font-bold";
          else if (line.type === "neofetch") colorClass = "text-indigo-300 whitespace-pre leading-none";

          return (
            <div key={idx} className={`${colorClass} leading-relaxed`}>
              {line.text}
            </div>
          );
        })}
        <div ref={terminalEndRef} />
      </div>

      {/* Input Line */}
      <div className="flex items-center gap-1.5 shrink-0 pt-2 border-t border-neutral-800/40 select-none">
        <span className="text-indigo-400 font-bold">dr-d@workspace:{currentDir}$</span>
        <input
          ref={inputRef}
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={handleKeyDown}
          autoFocus
          className="flex-1 bg-transparent text-neutral-200 outline-none font-mono text-xs border-none p-0 focus:ring-0"
        />
      </div>
    </div>
  );
};
export default TerminalApp;
