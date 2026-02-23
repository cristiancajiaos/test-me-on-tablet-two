import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormControl, FormGroup, Validators } from '@angular/forms';

@Component({
  selector: 'app-form',
  standalone: false,
  templateUrl: './form.html',
  styleUrl: './form.scss',
})
export class Form implements OnInit {

  public foo: FormGroup = new FormGroup({});

  constructor(
    private fb: FormBuilder
  ) {}

  ngOnInit() {
    this.foo = this.fb.group({
      email: new FormControl('', [Validators.required, Validators.email])
    });
  }

  get emailValid() {
    return this.foo.controls['email'].invalid;
  }
}
