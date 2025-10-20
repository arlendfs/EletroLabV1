import { router } from 'expo-router';
import { 
  GitBranch,
  ToggleLeft,
  Plug,
  LayoutGrid,
} from 'lucide-react-native';
import React from 'react';
import { 
  ScrollView, 
  StyleSheet, 
  Text, 
  TouchableOpacity, 
  View 
} from 'react-native';
import Colors from '@/constants/colors';

interface SubModule {
  id: string;
  title: string;
  description: string;
  icon: React.ComponentType<any>;
  route: string;
}

const SUB_MODULES: SubModule[] = [
  {
    id: 'serie-paralelo',
    title: 'Série e Paralelo',
    description: 'Entenda circuitos em série e paralelo com animações',
    icon: GitBranch,
    route: '/circuitos/serie-paralelo',
  },
  {
    id: 'interruptores',
    title: 'Interruptores',
    description: 'Simples, duplo, triplo e four-way explicados',
    icon: ToggleLeft,
    route: '/circuitos/interruptores',
  },
  {
    id: 'tomadas-chuveiro',
    title: 'Tomadas e Chuveiro',
    description: 'Ligações corretas e cálculos de potência',
    icon: Plug,
    route: '/circuitos/tomadas-chuveiro',
  },
  {
    id: 'planta',
    title: 'Planta Elétrica',
    description: 'Monte uma planta elétrica visual e interativa',
    icon: LayoutGrid,
    route: '/circuitos/planta',
  },
];

export default function CircuitosScreen() {
  return (
    <View style={styles.container}>
      <ScrollView 
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.header}>
          <Text style={styles.headerTitle}>Circuitos Residenciais Interativos</Text>
          <Text style={styles.headerDescription}>
            Aprenda a entender, montar e visualizar circuitos elétricos residenciais
            de forma prática e visual.
          </Text>
        </View>
        
        <View style={styles.grid}>
          {SUB_MODULES.map((module) => {
            const IconComponent = module.icon;
            
            return (
              <TouchableOpacity
                key={module.id}
                style={styles.card}
                onPress={() => router.push(module.route as any)}
                activeOpacity={0.7}
              >
                <View style={styles.iconContainer}>
                  <IconComponent size={28} color="#06B6D4" strokeWidth={2} />
                </View>
                <View style={styles.cardContent}>
                  <Text style={styles.cardTitle}>{module.title}</Text>
                  <Text style={styles.cardDescription}>{module.description}</Text>
                </View>
              </TouchableOpacity>
            );
          })}
        </View>

        <View style={styles.infoBox}>
          <Text style={styles.infoTitle}>💡 Objetivo Educacional</Text>
          <Text style={styles.infoText}>
            Ensinar, de forma prática e visual, o funcionamento de circuitos elétricos 
            residenciais, o uso correto de interruptores e tomadas, e a lógica de 
            dimensionamento básico de fios e disjuntores — simulando situações reais 
            que o eletricista encontra no dia a dia.
          </Text>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.light.background,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    padding: 20,
    paddingBottom: 40,
  },
  header: {
    marginBottom: 24,
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: '700' as const,
    color: Colors.light.text,
    marginBottom: 8,
  },
  headerDescription: {
    fontSize: 15,
    color: Colors.light.textSecondary,
    lineHeight: 22,
  },
  grid: {
    gap: 12,
  },
  card: {
    backgroundColor: Colors.light.card,
    borderRadius: 16,
    padding: 16,
    flexDirection: 'row',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 3,
    borderWidth: 1,
    borderColor: Colors.light.border,
  },
  iconContainer: {
    width: 48,
    height: 48,
    borderRadius: 12,
    backgroundColor: '#06B6D420',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 16,
  },
  cardContent: {
    flex: 1,
  },
  cardTitle: {
    fontSize: 16,
    fontWeight: '600' as const,
    color: Colors.light.text,
    marginBottom: 4,
  },
  cardDescription: {
    fontSize: 14,
    color: Colors.light.textSecondary,
    lineHeight: 20,
  },
  infoBox: {
    marginTop: 24,
    backgroundColor: '#06B6D410',
    borderRadius: 16,
    padding: 16,
    borderWidth: 1,
    borderColor: '#06B6D430',
  },
  infoTitle: {
    fontSize: 16,
    fontWeight: '600' as const,
    color: Colors.light.text,
    marginBottom: 8,
  },
  infoText: {
    fontSize: 14,
    color: Colors.light.textSecondary,
    lineHeight: 22,
  },
});
