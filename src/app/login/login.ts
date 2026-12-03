import { Component, inject, signal } from '@angular/core';

import {
  form,
  FormField,
  schema,
  required,
  email,
  minLength,
  validate
} from '@angular/forms/signals';

import { Credentials } from '../credentials';
import { AuthService } from '../auth.service';
import { Router } from '@angular/router';
import { ToastService } from '../toast.service';

const BLACKLISTED_EMAILS = [
  'admin@gmail.com',
  'test@gmail.com',
  'blocked@gmail.com'
];

// Custom validator
function emailNotBlacklisted(path: any) {
  validate(path, ({ value }) => {

    const emailValue = value();

    const currentEmail = typeof emailValue === 'string'
      ? emailValue.toLowerCase()
      : undefined;

    if (
      currentEmail &&
      BLACKLISTED_EMAILS.includes(currentEmail)
    ) {
      return {
        kind: 'blacklistedEmail',
        message: 'Cette adresse email est interdite.'
      };
    }

    return null;
  });
}

// Validation schema
const credentialsSchema = schema<Credentials>((path) => {

  required(path.email);
  email(path.email);
  emailNotBlacklisted(path.email);

  required(path.password);
  minLength(path.password, 4);

});

@Component({
  selector: 'app-login',
  imports: [FormField],
  templateUrl: './login.html',
})
export class Login {

  // 1. Signal containing the form data
  private readonly credentials = signal<Credentials>({
    email: '',
    password: ''
  });

  private auth = inject(AuthService);
  private router = inject(Router);
  private toast = inject(ToastService);

  envoyer() {
    if (this.loginForm().invalid()) return;

    this.auth.login(this.credentials()).subscribe({
      next: () => {
        this.toast.show('Connexion réussie', 'success');
        this.router.navigate(['/cv']);
      },
      error: (err) => {
        console.error(err);
        this.toast.show(
          err.status === 401 ? 'Email ou mot de passe incorrect.' : 'Connexion impossible.',
          'danger',
        );
      },
    });
  }

  // 2. Create the form
  protected readonly loginForm = form(
    this.credentials,
    credentialsSchema
  );
}