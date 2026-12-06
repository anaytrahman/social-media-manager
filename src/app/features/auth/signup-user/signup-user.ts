import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { AbstractControl, FormControl, FormGroupDirective, NgForm, NonNullableFormBuilder, ReactiveFormsModule, ValidationErrors, ValidatorFn, Validators } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { ErrorStateMatcher } from '@angular/material/core';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { Router, RouterLink } from '@angular/router';
import { map } from 'rxjs';
import { LoginService } from '../../../core/services/loginService';
import { AlertService } from '../../../core/services/alert';
// 👇 Use the SAME imports your login.component.ts uses for app config, messages & copyright
// import { APP_CONFIG } from '../../core/config/app.config';
// import { VALIDATION_MESSAGES } from '../../core/constants/validation-messages';

/** Group-level validator: password & confirmPassword must be equal */
export const passwordMatchValidator: ValidatorFn = (group: AbstractControl): ValidationErrors | null => {
  const password = group.get('password')?.value;
  const confirm = group.get('confirmPassword')?.value;
  return password && confirm && password !== confirm ? { passwordMismatch: true } : null;
};
/**
 * Shows the confirm-password error while the user is typing (dirty),
 * not only after blur — so mismatch appears on every keyup.
 */
export class ConfirmPasswordErrorMatcher implements ErrorStateMatcher {
  isErrorState(control: FormControl | null, form: FormGroupDirective | NgForm | null): boolean {
    if (!control) return false;
    const mismatch = !!control.parent?.hasError('passwordMismatch');
    const interacted = control.dirty || control.touched || !!form?.submitted;
    return (control.invalid || mismatch) && interacted;
  }
}
@Component({
  selector: 'smm-signup-user',
 imports: [
    ReactiveFormsModule,
    RouterLink,
    MatFormFieldModule,
    MatInputModule,
    MatIconModule,
    MatButtonModule,
    MatCheckboxModule,
  ],

  templateUrl: './signup-user.html',
  styleUrl: './signup-user.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SignupUser {
private readonly fb = inject(NonNullableFormBuilder);
  private readonly router = inject(Router);
  // private readonly auth = inject(AuthService);
  private readonly _loginService = inject(LoginService);
  private readonly _alertMsg = inject(AlertService);

  // 👇 Same as login component — replace with your actual sources
  readonly app = { name: 'Social Media Manager', tagline: 'Console', logoUrl: 'images/logo.svg' }; // inject(APP_CONFIG)
  readonly messages = {                                                                         // VALIDATION_MESSAGES
    required: (field: string) => `${field} is required.`,
    email: 'Please enter a valid email address.',
  };
  readonly copyright = `© ${new Date().getFullYear()} Social Media Manager. All rights reserved.`;

  readonly nameMinLength = 3;
  readonly passwordMinLength = 8;

  readonly hidePassword = signal(true);
  readonly hideConfirmPassword = signal(true);
  readonly loading = signal(false);
  readonly submitted = signal(false);
  readonly registerError = signal<string | null>(null);

  readonly confirmPasswordMatcher = new ConfirmPasswordErrorMatcher();

  readonly form = this.fb.group(
    {
      fullName: ['', [Validators.required, Validators.minLength(this.nameMinLength), Validators.pattern(/^[a-zA-Z\s.]+$/)]],
      email: ['', [Validators.required, Validators.email]],
      password: [
        '',
        [
          Validators.required,
          Validators.minLength(this.passwordMinLength),
          // at least 1 lowercase, 1 uppercase, 1 digit, 1 special char
          // Validators.pattern(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^A-Za-z0-9]).+$/),
        ],
      ],
      confirmPassword: ['', Validators.required],
      acceptTerms: [false, Validators.requiredTrue],
    },
    { validators: passwordMatchValidator },
  );

  /** Live "Passwords match" hint — updates on every keystroke */
  readonly passwordsMatch = toSignal(
    this.form.valueChanges.pipe(
      map(() => {
        const { password, confirmPassword } = this.form.getRawValue();
        return !!confirmPassword && password === confirmPassword;
      }),
    ),
    { initialValue: false },
  );

  registerHandler(): void {
    this.submitted.set(true);
    this.registerError.set(null);

    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    const { fullName, email, password } = this.form.getRawValue();
    this.loading.set(true);

  
     const payLoad ={
      Name: fullName.trim(),
      Email: email.trim(),
      Password: password
     }
    this._loginService.registerUser(payLoad).subscribe((res)=>{
          
      if(res.success){
       this._alertMsg.sucessMessage('Registration successful! Please log in.');
        this.router.navigate(['/login'], { queryParams: { registered: true } });
      }else{
        this._alertMsg.errorMessage(res?.message ?? 'Registration failed. Please try again.');
        this.loading.set(false);
      }
    })
    console.log('Register payload', { fullName: fullName.trim(), email, password });
    setTimeout(() => {
      this.loading.set(false);
      this.router.navigate(['/login']);
    }, 800);
  }
}
