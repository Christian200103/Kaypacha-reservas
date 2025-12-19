
import { CommonModule } from '@angular/common';
import { RoomsService } from '../../services/rooms.service';
import { Router } from '@angular/router';
import { Component, OnInit, ChangeDetectorRef } from '@angular/core';

@Component({
  selector: 'app-rooms',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './rooms.component.html',
})
export class RoomsComponent implements OnInit {
  rooms: any[] = [];

  constructor(
    private roomsService: RoomsService,
    private router: Router,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
  console.log('ENTRÓ A ROOMS COMPONENT');

  this.roomsService.getRooms().subscribe({
    next: (data: any) => {
      console.log('DATA RAW:', data);
      this.rooms = Array.isArray(data) ? data : (data?.data ?? []);
      console.log('ROOMS SET:', this.rooms);
      this.cdr.detectChanges();
    },
    error: (err) => console.error('ERROR /rooms:', err),
  });
}





  reservar(id: number) {
    console.log('NAVEGANDO A', id)
    this.router.navigate(['/reserve', id]);
  }
}
