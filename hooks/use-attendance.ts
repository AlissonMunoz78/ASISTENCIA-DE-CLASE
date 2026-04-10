import { useCallback, useEffect, useState } from 'react';

type AttendanceState = {
  message: string;
  isDisabled: boolean;
  currentDateTime: string;
};

const formatDateTime = (date: Date) =>
  date.toLocaleString('es-ES', {
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
  });

const isWithinClassHours = (date: Date) => {
  const hour = date.getHours();
  return hour >= 15 && hour < 18;
};

export const useAttendance = () => {
  const [state, setState] = useState<AttendanceState>({
    message: '',
    isDisabled: false,
    currentDateTime: formatDateTime(new Date()),
  });

  // Update current date and time every second
  useEffect(() => {
    const updateDateTime = () => {
      setState(prev => ({ ...prev, currentDateTime: formatDateTime(new Date()) }));
    };

    updateDateTime();
    const interval = setInterval(updateDateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  const markAttendance = useCallback(() => {
    const now = new Date();
    const isInSchedule = isWithinClassHours(now);

    setState(prev => ({
      ...prev,
      currentDateTime: formatDateTime(now),
      message: isInSchedule
        ? 'Asistencia registrada correctamente'
        : 'Fuera de horario de clase',
      isDisabled: isInSchedule,
    }));
  }, []);

  return {
    ...state,
    markAttendance,
  };
};