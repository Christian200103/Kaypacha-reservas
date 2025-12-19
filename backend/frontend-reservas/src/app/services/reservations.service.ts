import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environment } from '../../environments/environment';

@Injectable({
  providedIn: 'root',
})
export class ReservationsService {

  private apiUrl = environment.apiUrl;

  constructor(private http: HttpClient) {}

  getMyReservations() {
    return this.http.get<any[]>(
      `${this.apiUrl}/reservations/my`
    );
  }

  // =================================================
  // 👑 ADMIN → TODAS LAS RESERVAS
  // =================================================
  getAllReservations() {
    return this.http.get<any[]>(
      `${this.apiUrl}/reservations`
    );
  }

  // =================================================
  // 👤 USER → PAGAR RESERVA
  // =================================================
  pagarReserva(id: number) {
    return this.http.post(
      `${this.apiUrl}/reservations/${id}/pay`,
      {}
    );
  }

  // =================================================
  // 👑 ADMIN → CONFIRMAR RESERVA
  // =================================================
  confirmarReserva(id: number) {
    return this.http.patch(
      `${this.apiUrl}/reservations/${id}/confirm`,
      {}
    );
  }

  // =================================================
  // 👑 ADMIN → CANCELAR RESERVA
  // =================================================
  cancelarReserva(id: number) {
    return this.http.patch(
      `${this.apiUrl}/reservations/${id}/cancel`,
      {}
    );
  }


}
