import { ChangeDetectionStrategy, ChangeDetectorRef, Component, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, NgForm } from '@angular/forms';
import { SvgIconComponent } from '../../shared/svg-icon.component';

@Component({
  selector: 'app-connect',
  standalone: true,
  imports: [CommonModule, FormsModule, SvgIconComponent],
  templateUrl: './connect.component.html',
  styleUrl: './connect.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class ConnectComponent implements OnDestroy {
  formData = {
    name: '',
    email: '',
    subject: '',
    message: ''
  };

  isSubmitting = false;
  showToast = false;
  toastMessage = '';
  toastType: 'success' | 'error' = 'success';
  private toastTimeout: ReturnType<typeof setTimeout> | null = null;

  contactCards = [
    { icon: 'email', label: 'Email', value: 'mostafaahmed2372004@gmail.com', hint: 'Click to copy', action: () => this.copyEmail() },
    { icon: 'phone', label: 'Phone / WhatsApp', value: '+20 1120892274', hint: 'Click to copy', action: () => this.copyPhone() },
    { icon: 'location', label: 'Location', value: 'Cairo, Egypt', hint: 'Available remotely', action: () => this.triggerToast('Based in Cairo, Egypt', 'success') }
  ];

  constructor(private readonly cdr: ChangeDetectorRef) {}

  ngOnDestroy(): void {
    if (this.toastTimeout) clearTimeout(this.toastTimeout);
  }

  copyEmail(): void {
    navigator.clipboard?.writeText('mostafaahmed2372004@gmail.com');
    this.triggerToast('Email copied to clipboard!', 'success');
  }

  copyPhone(): void {
    navigator.clipboard?.writeText('+201120892274');
    this.triggerToast('Phone number copied!', 'success');
  }

  async sendMessage(form: NgForm): Promise<void> {
    if (!form.valid) return;

    this.isSubmitting = true;
    this.cdr.markForCheck();

    try {
      const response = await fetch('https://formsubmit.co/ajax/mostafaahmed2372004@gmail.com', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        body: JSON.stringify({
          name: this.formData.name,
          email: this.formData.email,
          _subject: `[Portfolio Contact] ${this.formData.subject}`,
          message: this.formData.message,
          _captcha: 'false'
        })
      });

      if (response.ok) {
        this.triggerToast(`Thank you, ${this.formData.name}! Your message was sent successfully.`, 'success');
        this.formData = { name: '', email: '', subject: '', message: '' };
        form.resetForm();
      } else {
        this.sendViaMailto();
      }
    } catch {
      this.sendViaMailto();
    } finally {
      this.isSubmitting = false;
      this.cdr.markForCheck();
    }
  }

  sendViaMailto(): void {
    const mailtoUrl = `mailto:mostafaahmed2372004@gmail.com?subject=${encodeURIComponent(this.formData.subject)}&body=${encodeURIComponent('From: ' + this.formData.name + ' (' + this.formData.email + ')\n\n' + this.formData.message)}`;
    window.location.href = mailtoUrl;
    this.triggerToast('Opening email client...', 'success');
  }

  sendViaWhatsApp(): void {
    if (!this.formData.name || !this.formData.message) {
      this.triggerToast('Please fill in name and message first', 'error');
      return;
    }
    const waText = `Hi Mostafa, I'm ${this.formData.name} (${this.formData.email})\nSubject: ${this.formData.subject}\nMessage: ${this.formData.message}`;
    window.open(`https://wa.me/201120892274?text=${encodeURIComponent(waText)}`, '_blank');
  }

  triggerToast(msg: string, type: 'success' | 'error' = 'success'): void {
    if (this.toastTimeout) clearTimeout(this.toastTimeout);
    this.toastMessage = msg;
    this.toastType = type;
    this.showToast = true;
    this.cdr.markForCheck();
    this.toastTimeout = setTimeout(() => {
      this.showToast = false;
      this.toastTimeout = null;
      this.cdr.markForCheck();
    }, 4500);
  }
}
