import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { bookingApi } from '../api/client';
import { Location, Reservation, Room } from '../types';

export default function Reservations() {
  const navigate = useNavigate();
  const [reservations, setReservations] = useState<Reservation[]>([]);
  const [locations, setLocations] = useState<Location[]>([]);
  const [rooms, setRooms] = useState<Room[]>([]);
  const [error, setError] = useState('');

  async function loadData() {
    try {
      const [reservationsResponse, locationsResponse, roomsResponse] = await Promise.all([
        bookingApi.get<Reservation[]>('/reservations'),
        bookingApi.get<Location[]>('/locations'),
        bookingApi.get<Room[]>('/rooms')
      ]);
      setReservations(reservationsResponse.data);
      setLocations(locationsResponse.data);
      setRooms(roomsResponse.data);
    } catch {
      setError('Erro ao carregar reservas. Faça login novamente.');
    }
  }

  useEffect(() => { loadData(); }, []);

  function getLocationName(id: number) {
    return locations.find((item) => item.id === id)?.name || `Local #${id}`;
  }

  function getRoomName(id: number) {
    return rooms.find((item) => item.id === id)?.name || `Sala #${id}`;
  }

  async function handleDelete(id: number) {
    const confirmed = window.confirm('Deseja realmente excluir esta reserva?');
    if (!confirmed) return;

    await bookingApi.delete(`/reservations/${id}`);
    await loadData();
  }

  function logout() {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    navigate('/login');
  }

  return (
    <main className="container">
      <div className="header">
        <div>
          <h1>Reservas de Salas</h1>
          <p>Gerencie as reservas da Banana Ltda.</p>
        </div>
        <div className="actions">
          <Link className="btn" to="/reservations/new">Nova reserva</Link>
          <button className="secondary" onClick={logout}>Sair</button>
        </div>
      </div>

      {error && <div className="error">{error}</div>}

      <table className="table">
        <thead>
          <tr>
            <th>Local</th>
            <th>Sala</th>
            <th>Início</th>
            <th>Fim</th>
            <th>Responsável</th>
            <th>Ações</th>
          </tr>
        </thead>
        <tbody>
          {reservations.map((reservation) => (
            <tr key={reservation.id}>
              <td>{getLocationName(reservation.location_id)}</td>
              <td>{getRoomName(reservation.room_id)}</td>
              <td>{new Date(reservation.start_at).toLocaleString('pt-BR')}</td>
              <td>{new Date(reservation.end_at).toLocaleString('pt-BR')}</td>
              <td>{reservation.responsible}</td>
              <td>
                <div className="actions">
                  <Link className="btn secondary" to={`/reservations/${reservation.id}`}>Editar</Link>
                  <button className="danger" onClick={() => handleDelete(reservation.id)}>Excluir</button>
                </div>
              </td>
            </tr>
          ))}
          {reservations.length === 0 && (
            <tr><td colSpan={6}>Nenhuma reserva cadastrada.</td></tr>
          )}
        </tbody>
      </table>
    </main>
  );
}
