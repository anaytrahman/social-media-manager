import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { NonNullableFormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../../core/services/auth';
import { APP_INFO, COPYRIGHT_TEXT, ROUTE_PATHS } from '../../../shared/constants/app.constants';
import { DEMO_CREDENTIALS } from '../../../shared/constants/auth.constants';
import { VALIDATION_MESSAGES } from '../../../shared/constants/common.constants';
import {
  MATERIAL_BUTTON_IMPORTS,
  MATERIAL_FORM_IMPORTS,
} from '../../../shared/material/material.imports';
import { LoginService } from '../../../core/services/loginService';
import { LocalStorage } from '../../../core/services/local-storage';
import { AlertService } from '../../../core/services/alert';

@Component({
  selector: 'smm-login',
  imports: [ReactiveFormsModule, ...MATERIAL_BUTTON_IMPORTS, ...MATERIAL_FORM_IMPORTS],
  templateUrl: './login.html',
  styleUrl: './login.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Login {
  private readonly auth = inject(AuthService);
  private readonly router = inject(Router);
  private readonly _loginService = inject(LoginService);
  readonly app = APP_INFO;
  readonly copyright = COPYRIGHT_TEXT;
  readonly demo = DEMO_CREDENTIALS;
  readonly messages = VALIDATION_MESSAGES;
  readonly _storage = inject(LocalStorage);
 private readonly _alertService =inject(AlertService);
  readonly hidePassword = signal(true);
  readonly loginError = signal('');

  readonly form = inject(NonNullableFormBuilder).group({
    email: ['', [Validators.required, Validators.email]],
    password: ['', Validators.required],
    rememberMe: [true],
  });

  navigateToSignup(){
    this.router.navigateByUrl('signup');
  }

  loginHandler(): void {
    this.loginError.set('');
    debugger
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    const { email, password, rememberMe } = this.form.getRawValue();

    const payload = {
      email: email,
      password,
    };
    this._loginService.login(payload).subscribe((res) => {
       debugger
      if (res.success) {
       const user = res.data;
        this.auth.login(user, user.token);
        // this._storage.setToken(user?.token);
        // this._storage.setLoggedInUser(user);
        this.router.navigateByUrl('/admin/dashboard');
      }else{
       
        this._alertService.errorMessage(res.message);
      }
    });
   
  }
}
