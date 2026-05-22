import { FormEvent, useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { bookingApi } from '../api/client';
import { Location, Reservation, ReservationPayload, Room } from '../types';

function toDatetimeLocal(value: string) {
  const date = new Date(value);
  const offset = date.getTimezoneOffset();
  const local = new Date(date.getTime() - offset * 60000);
  return local.toISOString().slice(0, 16);
}

export default function ReservationForm() {
  const { id } = useParams();
  const navigate = useNavigate();
  const isEditing = Boolean(id);

  const [locations, setLocations] = useState<Location[]>([]);
  const [rooms, setRooms] = useState<Room[]>([]);
  const [error, setError] = useState('');

  const [form, setForm] = useState<ReservationPayload>({
    location_id: 0,
    room_id: 0,
    start_at: '',
    end_at: '',
    responsible: '',
    coffee: false,
    people_count: null,
    description: ''
  });

  useEffect(() => {
    async function loadInitialData() {
      const [locationsResponse, roomsResponse] = await Promise.all([
        bookingApi.get<Location[]>('/locations'),
        bookingApi.get<Room[]>('/rooms')
      ]);
      setLocations(locationsResponse.data);
      setRooms(roomsResponse.data);

      if (id) {
        const reservationsResponse = await bookingApi.get<Reservation[]>('/reservations');
        const reservation = reservationsResponse.data.find((item) => item.id === Number(id));
        if (reservation) {
          setForm({
            location_id: reservation.location_id,
            room_id: reservation.room_id,
            start_at: toDatetimeLocal(reservation.start_at),
            end_at: toDatetimeLocal(reservation.end_at),
            responsible: reservation.responsible,
            coffee: reservation.coffee,
            people_count: reservation.people_count || null,
            description: reservation.description || ''
          });
        }
      }
    }
    loadInitialData();
  }, [id]);

  const filteredRooms = form.location_id
    ? rooms.filter((room) => room.location_id === Number(form.location_id))
    : rooms;

  function updateField<K extends keyof ReservationPayload>(key: K, value: ReservationPayload[K]) {
    setForm((current) => ({ ...current, [key]: value }));
  }

  async function handleSubmit(event: FormEvent) {
    event.preventDefault();
    setError('');

    const payload: ReservationPayload = {
      ...form,
      location_id: Number(form.location_id),
      room_id: Number(form.room_id),
      people_count: form.coffee ? Number(form.people_count) : null,
      start_at: new Date(form.start_at).toISOString(),
      end_at: new Date(form.end_at).toISOString()
    };

    try {
      if (isEditing) {
        await bookingApi.put(`/reservations/${id}`, payload);
      } else {
        await bookingApi.post('/reservations', payload);
      }
      navigate('/');
    } catch (err: any) {
      setError(err?.response?.data?.detail || 'Erro ao salvar reserva.');
    }
  }

  return (
    <main className="container">
      <section className="card">
        <div className="header">
          <div>
            <h1>{isEditing ? 'Editar reserva' : 'Nova reserva'}</h1>
            <p>Preencha os dados da reserva.</p>
          </div>
          <Link className="btn secondary" to="/">Voltar</Link>
        </div>

        {error && <div className="error">{error}</div>}

        <form className="form" onSubmit={handleSubmit}>
          <div className="grid">
            <label>Local / Filial
              <select value={form.location_id} onChange={(e) => updateField('location_id', Number(e.target.value))} required>
                <option value="0">Selecione</option>
                {locations.map((location) => <option key={location.id} value={location.id}>{location.name}</option>)}
              </select>
            </label>

            <label>Sala
              <select value={form.room_id} onChange={(e) => updateField('room_id', Number(e.target.value))} required>
                <option value="0">Selecione</option>
                {filteredRooms.map((room) => <option key={room.id} value={room.id}>{room.name}</option>)}
              </select>
            </label>

            <label>Data e hora de início
              <input type="datetime-local" value={form.start_at} onChange={(e) => updateField('start_at', e.target.value)} required />
            </label>

            <label>Data e hora de fim
              <input type="datetime-local" value={form.end_at} onChange={(e) => updateField('end_at', e.target.value)} required />
            </label>

            <label>Responsável
              <input value={form.responsible} onChange={(e) => updateField('responsible', e.target.value)} required />
            </label>

            <label style={{ display: 'flex', alignItems: 'center', gap: 10, marginTop: 24 }}>
              <input style={{ width: 'auto' }} type="checkbox" checked={form.coffee} onChange={(e) => updateField('coffee', e.target.checked)} />
              Café?
            </label>

            {form.coffee && (
              <label>Quantidade de pessoas
                <input type="number" min="1" value={form.people_count || ''} onChange={(e) => updateField('people_count', Number(e.target.value))} required />
              </label>
            )}
          </div>

          <label>Descrição
            <textarea value={form.description || ''} onChange={(e) => updateField('description', e.target.value)} />
          </label>

          <button type="submit">Salvar reserva</button>
        </form>
      </section>
    </main>
  );
}
