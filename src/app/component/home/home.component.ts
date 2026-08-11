import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import AOS from 'aos';

interface TerminalLog {
  type: 'command' | 'response' | 'info';
  text: string;
}

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './home.component.html',
  styleUrl: './home.component.css'
})
export class HomeComponent implements OnInit, OnDestroy {
  // Typing Effect
  titles = [
    'Full Stack MEAN Developer',
    'Angular & RxJS Specialist',
    'Node.js REST API Architect',
    'NoSQL MongoDB Engineer'
  ];
  currentTitleIndex = 0;
  displayedTitle = '';
  isDeleting = false;
  typingSpeed = 100;
  typingTimeout: any;

  // Interactive Terminal
  terminalInput = '';
  terminalLogs: TerminalLog[] = [
    { type: 'info', text: '🚀 MOSTAFA.DEV Cyber Terminal v2.4 initialized.' },
    { type: 'info', text: 'Type "help" or click quick commands below.' },
    { type: 'command', text: 'mostafa.getCurrentStatus()' },
    { type: 'response', text: '🟢 Available for Full-Time & Freelance MEAN Stack Roles.' }
  ];

  ngOnInit(): void {
    AOS.init({
      duration: 1000,
      easing: 'ease-out-cubic',
      once: true,
    });
    this.startTypingEffect();
  }

  ngOnDestroy(): void {
    if (this.typingTimeout) {
      clearTimeout(this.typingTimeout);
    }
  }

  startTypingEffect(): void {
    const currentFullText = this.titles[this.currentTitleIndex];

    if (this.isDeleting) {
      this.displayedTitle = currentFullText.substring(0, this.displayedTitle.length - 1);
      this.typingSpeed = 50;
    } else {
      this.displayedTitle = currentFullText.substring(0, this.displayedTitle.length + 1);
      this.typingSpeed = 100;
    }

    if (!this.isDeleting && this.displayedTitle === currentFullText) {
      this.typingSpeed = 2000; // Pause at end
      this.isDeleting = true;
    } else if (this.isDeleting && this.displayedTitle === '') {
      this.isDeleting = false;
      this.currentTitleIndex = (this.currentTitleIndex + 1) % this.titles.length;
      this.typingSpeed = 400;
    }

    this.typingTimeout = setTimeout(() => this.startTypingEffect(), this.typingSpeed);
  }

  runCommand(commandStr?: string): void {
    const cmd = (commandStr || this.terminalInput).trim().toLowerCase();
    if (!cmd) return;

    this.terminalLogs.push({ type: 'command', text: cmd });

    switch (cmd) {
      case 'help':
        this.terminalLogs.push({
          type: 'response',
          text: 'Available commands: help | skills | projects | contact | clear | bio | hire'
        });
        break;
      case 'skills':
        this.terminalLogs.push({
          type: 'response',
          text: '⚡ Stack: Angular 19, TypeScript, RxJS, Node.js, Express.js, MongoDB, Bootstrap 5, Git'
        });
        break;
      case 'projects':
        this.terminalLogs.push({
          type: 'response',
          text: '🌐 Top Works: 1) Brain Tech IT Agency 2) Shoppro E-Commerce 3) Executive Coza Dashboard'
        });
        break;
      case 'contact':
        this.terminalLogs.push({
          type: 'response',
          text: '📧 Email: mostafaahmed2372004@gmail.com | 📱 Phone/WA: +20 1120892274'
        });
        break;
      case 'bio':
        this.terminalLogs.push({
          type: 'response',
          text: '👨‍💻 Mostafa Elshike - Passionate Full Stack Developer crafting scalable applications.'
        });
        break;
      case 'hire':
        this.terminalLogs.push({
          type: 'response',
          text: '✅ Ready to collaborate! Scroll to Contact section or chat via WhatsApp.'
        });
        break;
      case 'clear':
        this.terminalLogs = [{ type: 'info', text: 'Terminal cleared.' }];
        break;
      default:
        this.terminalLogs.push({
          type: 'response',
          text: `Command "${cmd}" not recognized. Type "help" for valid commands.`
        });
        break;
    }

    this.terminalInput = '';
  }
}