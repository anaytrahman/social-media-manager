import { Injectable, signal } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class AlertService {
   readonly message = signal("");
   readonly type = signal<'success' | 'danger'>('success');

   private timer?: ReturnType<typeof setTimeout>;

   sucessMessage(message:string):void {
    debugger
      this.show(message, 'success');

   }
   errorMessage(message:string):void{
       this.show(message, 'danger')
   }

    private show(message: string, type: 'success' | 'danger'): void {
      debugger
    clearTimeout(this.timer);

    this.type.set(type);
    this.message.set(message);

    this.timer = setTimeout(() => {
      this.close();
    }, 5000);
  }

   close(): void {
    clearTimeout(this.timer);
    this.message.set('');
  }
}
