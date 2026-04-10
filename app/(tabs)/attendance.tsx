import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { useAttendance } from '@/hooks/use-attendance';
import { useThemeColor } from '@/hooks/use-theme-color';
import React from 'react';
import { StyleSheet, TouchableOpacity } from 'react-native';

export default function AttendanceScreen() {
  const { currentDateTime, message, isDisabled, markAttendance } = useAttendance();
  const tintColor = useThemeColor('tint');
  const disabledColor = useThemeColor('disabled');
  const successColor = useThemeColor('success');
  const errorColor = useThemeColor('error');

  const buttonBackgroundColor = isDisabled ? disabledColor : tintColor;
  const messageColor = message === 'Asistencia registrada correctamente' ? successColor : errorColor;

  return (
    <ThemedView style={styles.container}>
      <ThemedText type="title" style={styles.header}>
        Clase: Desarrollo Móvil-ESFOT
      </ThemedText>
      <ThemedText style={styles.dateTime}>
        Fecha y Hora: {currentDateTime}
      </ThemedText>
      <TouchableOpacity
        style={[styles.button, { backgroundColor: buttonBackgroundColor }]}
        onPress={markAttendance}
        disabled={isDisabled}
        accessibilityRole="button"
        accessibilityLabel="Marcar Asistencia"
        accessibilityState={{ disabled: isDisabled }}
      >
        <ThemedText style={styles.buttonText}>Marcar Asistencia</ThemedText>
      </TouchableOpacity>
      {message ? (
        <ThemedText style={[styles.message, { color: messageColor }]}>
          {message}
        </ThemedText>
      ) : null}
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 24,
    paddingVertical: 32,
  },
  header: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
    textAlign: 'center',
  },
  dateTime: {
    fontSize: 18,
    marginBottom: 30,
    textAlign: 'center',
  },
  button: {
    paddingVertical: 15,
    paddingHorizontal: 30,
    borderRadius: 10,
    marginBottom: 20,
    minWidth: 200,
    alignItems: 'center',
  },
  buttonText: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: 'bold',
  },
  message: {
    fontSize: 16,
    textAlign: 'center',
    fontWeight: 'bold',
  },
});