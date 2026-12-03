import { Component, signal } from '@angular/core';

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

  // 2. Create the form
  protected readonly loginForm = form(
    this.credentials,
    credentialsSchema
  );

  // 3. Submit
  envoyer() {

    if (this.loginForm().invalid()) {
      return;
    }

    console.log(
      'Formulaire valide, email :',
      this.credentials().email
    );
  }
}