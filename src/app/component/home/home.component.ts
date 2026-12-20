import { ChangeDetectionStrategy, Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { SvgIconComponent } from '../../shared/svg-icon.component';

interface TerminalLog {
  type: 'command' | 'response' | 'info';
  text: string;
}

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, FormsModule, SvgIconComponent],
  templateUrl: './home.component.html',
  styleUrl: './home.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class HomeComponent implements OnInit, OnDestroy {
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
  typingTimeout: ReturnType<typeof setTimeout> | null = null;

  terminalInput = '';
  terminalLogs: TerminalLog[] = [
    { type: 'info', text: 'MOSTAFA.DEV Terminal v3.0 initialized.' },
    { type: 'info', text: 'Type "help" or click quick commands below.' },
    { type: 'command', text: 'mostafa.getCurrentStatus()' },
    { type: 'response', text: 'Available for Full-Time & Freelance MEAN Stack Roles.' }
  ];

  ngOnInit(): void {
    this.startTypingEffect();
  }

  ngOnDestroy(): void {
    if (this.typingTimeout) clearTimeout(this.typingTimeout);
  }

  startTypingEffect(): void {
    const currentFullText = this.titles[this.currentTitleIndex];

    if (this.isDeleting) {
      this.displayedTitle = currentFullText.substring(0, this.displayedTitle.length - 1);
      this.typingSpeed = 45;
    } else {
      this.displayedTitle = currentFullText.substring(0, this.displayedTitle.length + 1);
      this.typingSpeed = 90;
    }

    if (!this.isDeleting && this.displayedTitle === currentFullText) {
      this.typingSpeed = 2200;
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
        this.terminalLogs.push({ type: 'response', text: 'Commands: help | skills | projects | contact | clear | bio | hire' });
        break;
      case 'skills':
        this.terminalLogs.push({ type: 'response', text: 'Stack: Angular 19, TypeScript, RxJS, Node.js, Express, MongoDB, Bootstrap 5, Git' });
        break;
      case 'projects':
        this.terminalLogs.push({ type: 'response', text: 'Top Works: Brain Tech IT Agency | Shoppro E-Commerce | Executive Coza Dashboard' });
        break;
      case 'contact':
        this.terminalLogs.push({ type: 'response', text: 'Email: mostafaahmed2372004@gmail.com | Phone/WA: +20 1120892274' });
        break;
      case 'bio':
        this.terminalLogs.push({ type: 'response', text: 'Mostafa Elshike - Passionate Full Stack Developer crafting scalable applications.' });
        break;
      case 'hire':
        this.terminalLogs.push({ type: 'response', text: 'Ready to collaborate! Scroll to Contact or chat via WhatsApp.' });
        break;
      case 'clear':
        this.terminalLogs = [{ type: 'info', text: 'Terminal cleared.' }];
        break;
      default:
        this.terminalLogs.push({ type: 'response', text: `Command "${cmd}" not recognized. Type "help".` });
        break;
    }

    this.terminalInput = '';
  }
}
