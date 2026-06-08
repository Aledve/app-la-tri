import React from 'react';
import { StyleSheet, Text, View, ScrollView, Image } from 'react-native';

export default function HomeScreen() {
  return (
    <ScrollView contentContainerStyle={styles.mainContainer}>
      
      {/* Contenedor del Encabezado */}
      <View style={styles.header}>
        <Text style={styles.title}>La Tri 🇪🇨</Text>
      </View>

      <Image 
        source={require('../../assets/images/tri.jpg')}
        style={styles.miImagenPersonalizada}
        resizeMode="cover" // Puede ser "contain" (encajar), "cover" (llenar) o "stretch" (estirar)
      />

      {/* Tarjeta de Información Principal */}
      <View style={styles.infoCard}>
        <Text style={styles.subtitle}>Selección Ecuatoriana de Fútbol</Text>
        <Text style={styles.description}>
          La Tricolor: Un Símbolo de Garra y Resiliencia

          La selección ecuatoriana de fútbol, cariñosamente conocida como La Tri, 
          se ha consolidado no solo por su notable evolución técnica y táctica, 
          sino por un espíritu indomable que la distingue en el continente. 
          Esta generación de jugadores representa una mezcla perfecta entre la fuerza física, 
          el talento descarado de su juventud y una valentía a prueba de todo.
        </Text>

        <Text style={styles.description}> 
          El Desafío Inicial: Remando Contra la Corriente

          El camino hacia la Copa del Mundo no comenzó en igualdad de condiciones. 
          Ecuador tuvo que iniciar las eliminatorias sudamericanas con una sanción de -3 puntos 
          en la tabla general, un castigo de escritorio que habría desmoralizado a cualquier otro equipo.
          Sin embargo, en lugar de hundirse ante la adversidad, La Tri transformó esa desventaja en combustible. 
          Cada partido se jugó con la urgencia de una final y con la determinación de recuperar lo que se les había restado.
        </Text>

        <Text style={styles.description}>
          Un Triunfo con Sabor a Épica
          Clasificar al Mundial en Sudamérica es, de por sí, 
          una de las tareas más difíciles del fútbol mundial. 
          Hacerlo habiendo arrancado desde el subsuelo de la 
          tabla de posiciones es una hazaña que quedará grabada 
          en la historia del deporte ecuatoriano. 
          Esta selección no solo logró el objetivo deportivo; 
          le regaló a su gente una lección de vida sobre cómo 
          enfrentar la injusticia con trabajo, valentía y una 
          fe inquebrantable en sí mismos.
        </Text>
        
        {/* Estadísticas / Datos */}
        <View style={styles.statsContainer}>
          <Text style={styles.statText}>⚽ Confederación: CONMEBOL</Text>
          <Text style={styles.statText}>🏟️ Apodo: La Tricolor</Text>
          <Text style={styles.statText}>🏆 Fundación: 1925</Text>
        </View>
      </View>

    </ScrollView>
  );
}

const styles = StyleSheet.create({
  mainContainer: {
    flexGrow: 1,
    backgroundColor: '#F2F2F2',
    alignItems: 'center',
    paddingTop: 40, 
  },
  header: {
    alignItems: 'center',
    justifyContent: 'center', // Para centrar el texto ahora que no hay imagen
    backgroundColor: '#0B2343',
    width: '100%',
    paddingVertical: 35,
    borderBottomLeftRadius: 35,
    borderBottomRightRadius: 35,
    marginBottom: 25,
    elevation: 6,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.3,
    shadowRadius: 5,
  },
  miImagenPersonalizada: {
    // --- DIMENSIONES ---
    width: 150,        // Ancho en píxeles
    height: 150,       // Alto en píxeles
    
    // --- FORMA ---
    borderRadius: 25,  // Si quieres que sea un círculo
    
    // --- POSICIONAMIENTO (Espaciado) ---
    marginTop: 20,     // Margen (espacio) hacia arriba
    marginBottom: 20,  // Margen (espacio) hacia abajo
    marginLeft: 10,    // Margen a la izquierda
    
    // --- POSICIONAMIENTO (Alineación) ---
    // Si la imagen está dentro de un <View> que no la centra, 
    // puedes forzar su propia alineación con alignSelf:
    alignSelf: 'center', 
  },
  title: {
    fontSize: 32,
    fontWeight: '900',
    color: '#FFD100',
    letterSpacing: 1,
  },
  infoCard: {
    backgroundColor: '#FFFFFF',
    width: '90%',
    borderRadius: 20,
    padding: 25,
    elevation: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  subtitle: {
    fontSize: 22,
    fontWeight: '800',
    color: '#0B2343',
    marginBottom: 12,
    textAlign: 'center',
  },
  description: {
    fontSize: 16,
    color: '#555555',
    lineHeight: 26,
    textAlign: 'justify',
    marginBottom: 20,
  },
  statsContainer: {
    backgroundColor: '#F8FAFC',
    padding: 15,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#E2E8F0',
  },
  statText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1E293B',
    marginBottom: 8,
  }
});