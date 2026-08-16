import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, NgForm } from '@angular/forms';

@Component({
  selector: 'app-connect',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './connect.component.html',
  styleUrl: './connect.component.css'
})
export class ConnectComponent {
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

  contactCards = [
    { icon: 'bi-envelope-at', label: 'Email Me', value: 'mostafaahmed2372004@gmail.com', action: () => this.copyEmail() },
    { icon: 'bi-telephone', label: 'Call Me', value: '+20 1120892274', action: () => this.copyPhone() },
    { icon: 'bi-geo-alt', label: 'Location', value: 'Cairo, Egypt', action: () => this.triggerToast('Based in Cairo, Egypt', 'success') }
  ];

  copyEmail() {
    navigator.clipboard.writeText('mostafaahmed2372004@gmail.com');
    this.triggerToast('Email copied to clipboard!', 'success');
  }

  copyPhone() {
    navigator.clipboard.writeText('+201120892274');
    this.triggerToast('Phone number copied!', 'success');
  }

  async sendMessage(form: NgForm) {
    if (!form.valid) return;

    this.isSubmitting = true;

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
    }
  }

  sendViaMailto() {
    const mailtoUrl = `mailto:mostafaahmed2372004@gmail.com?subject=${encodeURIComponent(this.formData.subject)}&body=${encodeURIComponent('From: ' + this.formData.name + ' (' + this.formData.email + ')\n\n' + this.formData.message)}`;
    window.location.href = mailtoUrl;
    this.triggerToast('Opening email client...', 'success');
  }

  sendViaWhatsApp() {
    if (!this.formData.name || !this.formData.message) {
      this.triggerToast('Please fill in name and message first', 'error');
      return;
    }
    const waText = `Hi Mostafa, I'm ${this.formData.name} (${this.formData.email})\nSubject: ${this.formData.subject}\nMessage: ${this.formData.message}`;
    window.open(`https://wa.me/201120892274?text=${encodeURIComponent(waText)}`, '_blank');
  }

  triggerToast(msg: string, type: 'success' | 'error' = 'success') {
    this.toastMessage = msg;
    this.toastType = type;
    this.showToast = true;
    setTimeout(() => { this.showToast = false; }, 5000);
  }
}
