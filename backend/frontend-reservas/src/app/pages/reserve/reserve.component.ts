import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../../environments/environment';
import { RoomsService } from '../../services/rooms.service';
import { ChangeDetectorRef } from '@angular/core';
import { AuthService } from '../../services/auth.service';
@Component({
  selector: 'app-reserve',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './reserve.component.html',
})
export class ReserveComponent implements OnInit {
  roomId!: number;
  room: any = null;
  total = 0;
  totalExtras = 0;

  form: any = {
    fechaInicio: '',
    fechaFin: '',
    cantidadPersonas: 1,
    comentarioExtra: '',
    extras: [],
  };

  extras = [
    { id: 1, nombre: 'Agua', precio: 1, cantidad: 0 },
    { id: 2, nombre: 'Gaseosa', precio: 3, cantidad: 0 },
  ];

  constructor(
    private route: ActivatedRoute,
    private http: HttpClient,
    private router: Router,
    private roomService: RoomsService,
    private cdr: ChangeDetectorRef,
    private authService: AuthService
  ) {}

  ngOnInit() {
    this.roomId = Number(this.route.snapshot.paramMap.get('id'));

    this.roomService.getRoomById(this.roomId).subscribe({
      next: room=> {
        this.room = room;
        this.calcularTotal();
        this.cdr.detectChanges();
      },
      error: err => console.error(err),
    });
  }
  calcularNoches(): number {
  if (!this.form.fechaInicio || !this.form.fechaFin) return 0;

  const inicio = new Date(this.form.fechaInicio);
  const fin = new Date(this.form.fechaFin);

  if (fin <= inicio) return 0;

  const diffMs = fin.getTime() - inicio.getTime();
  return Math.ceil(diffMs / (1000 * 60 * 60 * 24));
}

calcularTotal() {
  const noches = this.calcularNoches();
  const precioPorDia = this.room ? Number(this.room.precioPorDia) : 0;

  const totalHabitacion = noches * precioPorDia;

  const totalExtras = this.extras.reduce(
    (sum, e) => sum + (Number(e.precio) * Number(e.cantidad)),
    0
  );

  this.total = totalHabitacion + totalExtras;
  this.cdr.detectChanges();
}


  sumar(e: any) {
    e.cantidad++;
    this.calcularTotal();
  }

  restar(e: any) {
    if (e.cantidad > 0) e.cantidad--;
    this.calcularTotal();
  }

  submit() {

  if (!this.authService.isLoggedIn()) {
    alert('Debes iniciar sesión para poder reservar');
    this.router.navigate(['/login']);
    return;
  }

  if (!this.form.fechaInicio || !this.form.fechaFin) {
    alert('Debes seleccionar las fechas');
    return;
  }

  if (this.form.cantidadPersonas > this.room.capacidad) {
    alert(`Máximo ${this.room.capacidad} personas permitidas`);
    return;
  }

  const payload = {
    roomId: Number(this.roomId),
    fechaInicio: this.form.fechaInicio,
    fechaFin: this.form.fechaFin,
    cantidadPersonas: Number(this.form.cantidadPersonas),
    comentarioExtra: this.form.comentarioExtra || '',
    extras: this.extras
      .filter(e => e.cantidad > 0)
      .map(e => ({
        extraId: Number(e.id),
        cantidad: Number(e.cantidad),
      })),
  };

  // 🔴 ESTO ES CLAVE
  console.log('📦 PAYLOAD QUE SE ENVÍA AL BACKEND:', payload);

  this.http
    .post(`${environment.apiUrl}/reservations`, payload)
    .subscribe({
  next: () => {
    alert('Reserva creada');
    this.router.navigate(['/rooms']);
  },
  error: err => {
    console.error('ERROR BACKEND', err.error);
    alert(err.error.message);
  }
});

  }
  validarCapacidad() {
    if (!this.room) return;

    if (this.form.cantidadPersonas > this.room.capacidad) {
      this.form.cantidadPersonas = this.room.capacidad;
      alert(`Máximo ${this.room.capacidad} personas para esta habitación`);
    }

    if (this.form.cantidadPersonas < 1) {
      this.form.cantidadPersonas = 1;
    }

    this.cdr.detectChanges();
  }

}
