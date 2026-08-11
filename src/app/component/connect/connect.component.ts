import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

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

  copyEmail() {
    const email = 'mostafaahmed2372004@gmail.com';
    navigator.clipboard.writeText(email);
    this.triggerToast('تم نسخ البريد الإلكتروني للحافظة: ' + email, 'success');
  }

  copyPhone() {
    const phone = '+201120892274';
    navigator.clipboard.writeText(phone);
    this.triggerToast('تم نسخ رقم الهاتف للحافظة: ' + phone, 'success');
  }

  async sendMessage(form: any) {
    if (!form.valid) return;

    this.isSubmitting = true;

    try {
      // Send real email via FormSubmit AJAX service directly to mostafaahmed2372004@gmail.com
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
        this.triggerToast(`شكراً لك يا ${this.formData.name}! تم إرسال رسالتك بنجاح إلى إيميل مصطفى.`, 'success');
        this.formData = { name: '', email: '', subject: '', message: '' };
        form.resetForm();
      } else {
        // Fallback: Open mailto directly if API encounters issue
        this.sendViaMailto();
      }
    } catch (error) {
      // Fallback: Open mailto directly
      this.sendViaMailto();
    } finally {
      this.isSubmitting = false;
    }
  }

  sendViaMailto() {
    const mailtoUrl = `mailto:mostafaahmed2372004@gmail.com?subject=${encodeURIComponent(this.formData.subject)}&body=${encodeURIComponent('From: ' + this.formData.name + ' (' + this.formData.email + ')\n\n' + this.formData.message)}`;
    window.location.href = mailtoUrl;
    this.triggerToast('تم فتح تطبيق البريد للإرسال المباشر لمصطفى!', 'success');
  }

  sendViaWhatsApp() {
    if (!this.formData.name || !this.formData.message) {
      this.triggerToast('يرجى ملء الاسم والرسالة أولاً للإرسال عبر واتساب', 'error');
      return;
    }
    const waText = `مرحباً مصطفى، أنا ${this.formData.name} (${this.formData.email})\nالموضوع: ${this.formData.subject}\nالرسالة: ${this.formData.message}`;
    const waUrl = `https://wa.me/201120892274?text=${encodeURIComponent(waText)}`;
    window.open(waUrl, '_blank');
  }

  triggerToast(msg: string, type: 'success' | 'error' = 'success') {
    this.toastMessage = msg;
    this.toastType = type;
    this.showToast = true;
    setTimeout(() => {
      this.showToast = false;
    }, 5000);
  }
}
