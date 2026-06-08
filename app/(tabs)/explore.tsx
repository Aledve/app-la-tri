import React, { useState, useRef } from 'react';
import { StyleSheet, View, Text, Image, Pressable, Animated, ScrollView, Dimensions } from 'react-native';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { Fonts } from '@/constants/theme'; // Ajusta si no tienes esta constante

const { width } = Dimensions.get('window');

// 1. Definimos la estructura de datos para nuestros jugadores
const jugadoresConvocados = [
  {
    id: '1',
    nombre: 'Piero Hincapié',
    posicion: 'Defensa Central',
    edad: 24,
    estatura: '1.84 m',
    peso: '77 kg',
    // Reemplaza require() con tus imágenes reales
    imagen: require('../../assets/images/piero.jpg'), 
  },
  {
    id: '2',
    nombre: 'Moisés Caicedo',
    posicion: 'Centrocampista',
    edad: 24,
    estatura: '1.78 m',
    peso: '73 kg',
    imagen: require('../../assets/images/moi.jpg'),
  },
  {
    id: '3',
    nombre: 'Enner Valencia',
    posicion: 'Delantero',
    edad: 36,
    estatura: '1.77 m',
    peso: '74 kg',
    imagen: require('../../assets/images/enner.jpg'),
  },
    {
    id: '4',
    nombre: 'William Pacho',
    posicion: 'Defensa Central',
    edad: 24,
    estatura: '1.88 m',
    peso: '81 kg',
    imagen: require('../../assets/images/pacho.jpg'),
  },
];

// 2. Componente de Tarjeta Animada (Flip Card)
const PlayerCard = ({ jugador }) => {
  // Estado para saber de qué lado está la tarjeta
  const [isFlipped, setIsFlipped] = useState(false);
  
  // Valor animado que irá de 0 a 180
  const flipAnimation = useRef(new Animated.Value(0)).current;

  // Función que ejecuta la animación al tocar
  const flipCard = () => {
    if (isFlipped) {
      Animated.timing(flipAnimation, {
        toValue: 0,
        duration: 400,
        useNativeDriver: true, // Mejora el rendimiento usando el hilo nativo
      }).start();
    } else {
      Animated.timing(flipAnimation, {
        toValue: 180,
        duration: 400,
        useNativeDriver: true,
      }).start();
    }
    setIsFlipped(!isFlipped);
  };

  // Interpolaciones para rotar el anverso y el reverso
  const frontInterpolate = flipAnimation.interpolate({
    inputRange: [0, 180],
    outputRange: ['0deg', '180deg'],
  });

  const backInterpolate = flipAnimation.interpolate({
    inputRange: [0, 180],
    outputRange: ['180deg', '360deg'],
  });

  const frontAnimatedStyle = { transform: [{ rotateY: frontInterpolate }] };
  const backAnimatedStyle = { transform: [{ rotateY: backInterpolate }] };

  return (
    <View style={styles.cardContainer}>
      <Pressable onPress={flipCard}>
        {/* ANVERSO DE LA TARJETA (Foto y Nombre) */}
        <Animated.View style={[styles.card, styles.cardFront, frontAnimatedStyle]}>
          <Image source={jugador.imagen} style={styles.playerImage} resizeMode="contain" />
          <Text style={styles.playerName}>{jugador.nombre}</Text>
          <Text style={styles.tapInstruction}>Toca para ver info</Text>
        </Animated.View>

        {/* REVERSO DE LA TARJETA (Estadísticas) */}
        <Animated.View style={[styles.card, styles.cardBack, backAnimatedStyle]}>
          <Text style={styles.backTitle}>{jugador.nombre}</Text>
          <View style={styles.statsList}>
            <Text style={styles.statItem}>⚽ Posición: {jugador.posicion}</Text>
            <Text style={styles.statItem}>🎂 Edad: {jugador.edad} años</Text>
            <Text style={styles.statItem}>📏 Estatura: {jugador.estatura}</Text>
            <Text style={styles.statItem}>⚖️ Peso: {jugador.peso}</Text>
          </View>
        </Animated.View>
      </Pressable>
    </View>
  );
};

// 3. Pantalla Principal
export default function ExploreScreen() {
  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.scrollContent}>
      
      <ThemedView style={styles.header}>
        <ThemedText type="title" style={styles.mainTitle}>
          Convocados Mundial 2026 🇪🇨
        </ThemedText>
        <ThemedText style={styles.subtitle}>
          Conoce a los guerreros de La Tri. Toca una tarjeta para ver sus estadísticas.
        </ThemedText>
      </ThemedView>

      <View style={styles.grid}>
        {jugadoresConvocados.map((jugador) => (
          <PlayerCard key={jugador.id} jugador={jugador} />
        ))}
      </View>

    </ScrollView>
  );
}

// 4. Estilos
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f7f327e1',
  },
  scrollContent: {
    paddingBottom: 40,
  },
  header: {
    paddingTop: 60,
    paddingBottom: 20,
    paddingHorizontal: 20,
    backgroundColor: '#0B2343',
    alignItems: 'center',
    borderBottomLeftRadius: 30,
    borderBottomRightRadius: 30,
    marginBottom: 20,
  },
  mainTitle: {
    color: '#FFD100',
    textAlign: 'center',
    fontSize: 26,
    marginBottom: 10,
  },
  subtitle: {
    color: '#FFFFFF',
    textAlign: 'center',
    fontSize: 14,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    gap: 15,
    paddingHorizontal: 10,
  },
  // Estilos de la Tarjeta Base
  cardContainer: {
    width: width * 0.15, // Ocupa un poco menos de la mitad de la pantalla
    height: 100,
  },
  card: {
    width: '100%',
    height: 250,
    position: 'absolute', // Permite que el anverso y reverso se superpongan
    backfaceVisibility: 'hidden', // OCULTA la parte trasera cuando gira
    borderRadius: 15,
    padding: 15,
    alignItems: 'center',
    justifyContent: 'center',
    elevation: 5,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
  },
  // Anverso (Frente)
  cardFront: {
    backgroundColor: '#ffffff',
  },
  playerImage: {
    width: 175,
    height: 175,
    borderRadius: 10,
    marginBottom: 10,
  },
  playerName: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#0B2343',
    textAlign: 'center',
  },
  tapInstruction: {
    fontSize: 10,
    color: '#888',
    marginTop: 5,
  },
  // Reverso (Atrás)
  cardBack: {
    backgroundColor: '#0B2343',
  },
  backTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#FFD100',
    marginBottom: 15,
    textAlign: 'center',
  },
  statsList: {
    width: '100%',
  },
  statItem: {
    fontSize: 13,
    color: '#FFFFFF',
    marginBottom: 8,
  },
});