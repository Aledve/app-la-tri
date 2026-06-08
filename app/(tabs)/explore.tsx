import React, { useState, useRef } from 'react';
import { StyleSheet, View, Text, Image, Pressable, Animated, ScrollView, Dimensions, Platform } from 'react-native';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';

const { width } = Dimensions.get('window');

// Lógica de Responsividad: Calculamos el ancho dependiendo de si es Web o Móvil
const isWeb = Platform.OS === 'web';
const cardWidth = isWeb ? 200 : (width / 2) - 20; // En web tamaño fijo, en móvil la mitad de la pantalla

// 1. Estructura de datos organizada por secciones conservando tus rutas de imágenes
const seccionesJugadores = [
  {
    titulo: 'Arqueros 🧤',
    datos: [
      { id: '1', 
        nombre: 'Gonzalo Valle', 
        posicion: 'Portero', 
        edad: 30, 
        estatura: '1.85 m', 
        peso: '83 kg', 
        imagen: require('../../assets/images/valle.jpg') 
      },
      { id: '2', 
        nombre: 'Hernán Galíndez', 
        posicion: 'Portero', 
        edad: 39, 
        estatura: '1.89 m', 
        peso: '83 kg', 
        imagen: require('../../assets/images/galindez.jpg') 
      },
      { id: '3', 
        nombre: 'Moisés Ramírez', 
        posicion: 'Portero', 
        edad: 25, 
        estatura: '1.85 m', 
        peso: '78 kg', 
        imagen: require('../../assets/images/ramirez.jpg') 
      },
    ]
  },
  {
    titulo: 'Defensas 🛡️',
    datos: [
      { id: '4', 
        nombre: 'Piero Hincapié', 
        posicion: 'Defensa Central', 
        edad: 24, 
        estatura: '1.84 m', 
        peso: '77 kg', 
        imagen: require('../../assets/images/piero.jpg') 
      },
      { id: '5', 
        nombre: 'William Pacho', 
        posicion: 'Defensa Central', 
        edad: 24, 
        estatura: '1.88 m', 
        peso: '81 kg', 
        imagen: require('../../assets/images/pacho.jpg') 
      },
      { id: '6', 
        nombre: 'Félix Torres', 
        posicion: 'Defensa Central', 
        edad: 29, 
        estatura: '1.87 m', 
        peso: '79 kg', 
        imagen: require('../../assets/images/logo-tri.png') 
      },
      { id: '7', 
        nombre: 'Joel Ordóñez', 
        posicion: 'Defensa Central', 
        edad: 22, 
        estatura: '1.88 m', 
        peso: '80 kg', 
        imagen: require('../../assets/images/logo-tri.png') 
      },
      { id: '8', 
        nombre: 'Pervis Estupiñán', 
        posicion: 'Lateral Izquierdo', 
        edad: 28, 
        estatura: '1.75 m', 
        peso: '73 kg', 
        imagen: require('../../assets/images/pervis.jpg') 
      },
      { id: '9', 
        nombre: 'Jackson Porozo', 
        posicion: 'Defensa Central', 
        edad: 25, 
        estatura: '1.92 m', 
        peso: '87 kg', 
        imagen: require('../../assets/images/logo-tri.png') 
      },
      { id: '10', 
        nombre: 'Angelo Preciado', 
        posicion: 'Lateral Derecho', 
        edad: 28, 
        estatura: '1.74 m', 
        peso: '71 kg', 
        imagen: require('../../assets/images/logo-tri.png') 
      },
      { id: '11', 
        nombre: 'Yaimar Medina', 
        posicion: 'Lateral Izquierdo', 
        edad: 21, 
        estatura: '1.76 m', 
        peso: '72 kg', 
        imagen: require('../../assets/images/logo-tri.png') 
      },
    ]
  },
  {
    titulo: 'Mediocampistas ⚙️',
    datos: [
      { id: '12', 
        nombre: 'Moisés Caicedo', 
        posicion: 'Centrocampista', 
        edad: 24, 
        estatura: '1.78 m', 
        peso: '73 kg', 
        imagen: require('../../assets/images/moi.jpg') 
      },
      { id: '13', 
        nombre: 'Denil Castillo', 
        posicion: 'Pivote', 
        edad: 22, 
        estatura: '1.89 m', 
        peso: '80 kg', 
        imagen: require('../../assets/images/logo-tri.png') 
      },
      { id: '14', 
        nombre: 'Alan Franco', 
        posicion: 'Mediocentro', 
        edad: 27, 
        estatura: '1.74 m', 
        peso: '70 kg', 
        imagen: require('../../assets/images/logo-tri.png') 
      },
      { id: '15', 
        nombre: 'Jordy Alcívar', 
        posicion: 'Mediocentro', 
        edad: 26, 
        estatura: '1.72 m', 
        peso: '69 kg', 
        imagen: require('../../assets/images/logo-tri.png') 
      },
      { id: '16', 
        nombre: 'Kendry Páez', 
        posicion: 'Medio Centro Ofensivo', 
        edad: 19, 
        estatura: '1.78 m', 
        peso: '71 kg', 
        imagen: require('../../assets/images/kendry.jpg') 
      },
      { id: '17', 
        nombre: 'Pedro Vite', 
        posicion: 'Medio Centro Ofensivo', 
        edad: 24, 
        estatura: '1.71 m', 
        peso: '68 kg', 
        imagen: require('../../assets/images/logo-tri.png') 
      },
      { id: '18', 
        nombre: 'John Yeboah', 
        posicion: 'Extremo Derecho', 
        edad: 25, 
        estatura: '1.70 m', 
        peso: '68 kg', 
        imagen: require('../../assets/images/yeboah.jpg') 
      },
    ]
  },
  {
    titulo: 'Delanteros ⚡',
    datos: [
      { id: '19', 
        nombre: 'Gonzalo Plata', 
        posicion: 'Extremo Derecho', 
        edad: 25, 
        estatura: '1.78 m', 
        peso: '76 kg', 
        imagen: require('../../assets/images/plata.jpg') 
      },
      { id: '20', 
        nombre: 'Enner Valencia', 
        posicion: 'Delantero', 
        edad: 36, 
        estatura: '1.77 m', 
        peso: '74 kg', 
        imagen: require('../../assets/images/enner.jpg') 
      },
      { id: '21', 
        nombre: 'Kevin Rodríguez', 
        posicion: 'Delantero Centro', 
        edad: 26, 
        estatura: '1.90 m', 
        peso: '82 kg', 
        imagen: require('../../assets/images/logo-tri.png') 
      },
      { id: '22', 
        nombre: 'Alan Minda', 
        posicion: 'Extremo Izquierdo', 
        edad: 23, 
        estatura: '1.71 m', 
        peso: '67 kg', 
        imagen: require('../../assets/images/logo-tri.png') 
      },
      { id: '23', 
        nombre: 'Jordy Caicedo', 
        posicion: 'Delantero Centro', 
        edad: 28, 
        estatura: '1.86 m', 
        peso: '82 kg', 
        imagen: require('../../assets/images/jordy.jpg') 
      },
      { id: '24', 
        nombre: 'Anthony Valencia', 
        posicion: 'Extremo Derecho', 
        edad: 22, 
        estatura: '1.74 m', 
        peso: '68 kg', 
        imagen: require('../../assets/images/logo-tri.png') 
      },
      { id: '25', 
        nombre: 'Nilson Angulo', 
        posicion: 'Extremo Derecho', 
        edad: 22, 
        estatura: '1.78 m', 
        peso: '72 kg', 
        imagen: require('../../assets/images/logo-tri.png') 
      },
      { id: '26', 
        nombre: 'Jeremy Arévalo', 
        posicion: 'Delantero', 
        edad: 20, 
        estatura: '1.76 m', 
        peso: '71 kg', 
        imagen: require('../../assets/images/logo-tri.png') 
      }
    ]
  }
];

// 2. Componente de Tarjeta Animada (Flip Card)
const PlayerCard = ({ jugador }) => {
  const [isFlipped, setIsFlipped] = useState(false);
  const flipAnimation = useRef(new Animated.Value(0)).current;

  const flipCard = () => {
    Animated.timing(flipAnimation, {
      toValue: isFlipped ? 0 : 180,
      duration: 400,
      useNativeDriver: true, 
    }).start();
    setIsFlipped(!isFlipped);
  };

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
      <Pressable onPress={flipCard} style={styles.touchable}>
        {/* ANVERSO */}
        <Animated.View style={[styles.card, styles.cardFront, frontAnimatedStyle]}>
          <Image source={jugador.imagen} style={styles.playerImage} resizeMode="cover" />
          <Text style={styles.playerName}>{jugador.nombre}</Text>
          <Text style={styles.tapInstruction}>Toca para ver info</Text>
        </Animated.View>

        {/* REVERSO */}
        <Animated.View style={[styles.card, styles.cardBack, backAnimatedStyle]}>
          <Text style={styles.backTitle}>{jugador.nombre}</Text>
          <View style={styles.divider} />
          <View style={styles.statsList}>
            <Text style={styles.statItem}>⚽ Pos: {jugador.posicion}</Text>
            <Text style={styles.statItem}>🎂 Edad: {jugador.edad} años</Text>
            <Text style={styles.statItem}>📏 Est: {jugador.estatura}</Text>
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

      {/* Renderizado dinámico por secciones */}
      {seccionesJugadores.map((seccion) => (
        <View key={seccion.titulo} style={styles.sectionWrapper}>
          <Text style={styles.sectionTitle}>{seccion.titulo}</Text>
          <View style={styles.grid}>
            {seccion.datos.map((jugador) => (
              <PlayerCard key={jugador.id} jugador={jugador} />
            ))}
          </View>
        </View>
      ))}

    </ScrollView>
  );
}

// 4. Estilos Corregidos para evitar Overlapping
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f7f327e1', // Tu color de fondo original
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
  sectionWrapper: {
    paddingVertical: 10,
  },
  sectionTitle: {
    fontSize: 22,
    fontWeight: '900',
    color: '#0B2343',
    marginLeft: 15,
    marginBottom: 15,
    borderLeftWidth: 4,
    borderLeftColor: '#0B2343',
    paddingLeft: 10,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    gap: 12,
    paddingHorizontal: 10,
  },
  // EL FIX PRINCIPAL: Contenedor estricto para que Flexbox reserve el espacio
  cardContainer: {
    width: cardWidth, 
    height: 310, // Altura fija que previene que las tarjetas se encimen
  },
  touchable: {
    flex: 1,
  },
  card: {
    width: '100%',
    height: 300,
    position: 'absolute',
    backfaceVisibility: 'hidden',
    borderRadius: 15,
    padding: 10,
    alignItems: 'center',
    justifyContent: 'center',
    elevation: 5,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
  },
  cardFront: {
    backgroundColor: '#ffffff',
  },
  playerImage: {
    width: '100%',
    height: 200, // Ajustado para que quepa bien el texto abajo
    borderRadius: 10,
    marginBottom: 10,
  },
  playerName: {
    fontSize: 15,
    fontWeight: 'bold',
    color: '#0B2343',
    textAlign: 'center',
  },
  tapInstruction: {
    fontSize: 11,
    color: '#888',
    marginTop: 4,
  },
  cardBack: {
    backgroundColor: '#0B2343',
  },
  backTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#FFD100',
    marginBottom: 5,
    textAlign: 'center',
  },
  divider: { 
    height: 2, 
    width: '50%', 
    backgroundColor: '#FFD100', 
    marginBottom: 15 
  },
  statsList: {
    width: '100%',
    paddingHorizontal: 5,
  },
  statItem: {
    fontSize: 13,
    color: '#FFFFFF',
    marginBottom: 8,
  },
});