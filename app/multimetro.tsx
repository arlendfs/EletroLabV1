import React, { useState } from 'react';
import {
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  Animated,
} from 'react-native';
import { 
  Zap, 
  Activity, 
  Radio,
  Lightbulb,
  Battery,
  Power,
  CheckCircle2,
  XCircle,
} from 'lucide-react-native';

import Colors from '@/constants/colors';

type MultimeterMode = 'voltage' | 'current' | 'resistance' | 'continuity';
type Scenario = 'outlet' | 'battery' | 'lamp' | 'motor';

interface ScenarioData {
  id: Scenario;
  title: string;
  icon: React.ComponentType<any>;
  description: string;
  correctMode: MultimeterMode;
  reading: string;
  tips: string[];
}

const SCENARIOS: ScenarioData[] = [
  {
    id: 'outlet',
    title: 'Tomada',
    icon: Power,
    description: 'Medindo tensão em uma tomada residencial',
    correctMode: 'voltage',
    reading: '127V AC',
    tips: [
      'Use o modo de tensão AC (V~)',
      'Insira as pontas nos furos da tomada',
      'Nunca toque nas partes metálicas',
      'Confirme se o multímetro está na escala correta (acima de 127V)',
    ],
  },
  {
    id: 'battery',
    title: 'Bateria',
    icon: Battery,
    description: 'Testando tensão de uma pilha/bateria',
    correctMode: 'voltage',
    reading: '9V DC',
    tips: [
      'Use o modo de tensão DC (V⎓)',
      'Ponta vermelha no positivo (+)',
      'Ponta preta no negativo (-)',
      'Leitura negativa indica polaridade invertida',
    ],
  },
  {
    id: 'lamp',
    title: 'Lâmpada',
    icon: Lightbulb,
    description: 'Verificando continuidade do filamento',
    correctMode: 'continuity',
    reading: 'Bip sonoro',
    tips: [
      'Desligue a energia antes de testar',
      'Use o modo de continuidade (•)))',
      'Toque as pontas nos terminais da lâmpada',
      'Se emitir som, há continuidade (lâmpada boa)',
    ],
  },
  {
    id: 'motor',
    title: 'Motor',
    icon: Activity,
    description: 'Medindo corrente consumida pelo motor',
    correctMode: 'current',
    reading: '3.2A',
    tips: [
      'CUIDADO: requer conexão em série',
      'Desligue o circuito antes de conectar',
      'Mova o cabo vermelho para a entrada A (amperes)',
      'Reconecte o circuito passando pelo multímetro',
    ],
  },
];

const MODE_INFO: Record<MultimeterMode, { label: string; icon: React.ComponentType<any>; unit: string }> = {
  voltage: { label: 'Tensão (V)', icon: Zap, unit: 'V' },
  current: { label: 'Corrente (A)', icon: Activity, unit: 'A' },
  resistance: { label: 'Resistência (Ω)', icon: Radio, unit: 'Ω' },
  continuity: { label: 'Continuidade', icon: Radio, unit: '•)))' },
};

export default function MultimetroScreen() {
  const [selectedMode, setSelectedMode] = useState<MultimeterMode>('voltage');
  const [selectedScenario, setSelectedScenario] = useState<Scenario>('outlet');
  const [isMeasuring, setIsMeasuring] = useState<boolean>(false);
  const [showResult, setShowResult] = useState<boolean>(false);
  const [pulseAnim] = useState(new Animated.Value(1));

  const currentScenario = SCENARIOS.find((s) => s.id === selectedScenario)!;
  const isCorrectMode = selectedMode === currentScenario.correctMode;

  const handleMeasure = () => {
    setIsMeasuring(true);
    setShowResult(false);

    Animated.sequence([
      Animated.timing(pulseAnim, {
        toValue: 1.2,
        duration: 300,
        useNativeDriver: true,
      }),
      Animated.timing(pulseAnim, {
        toValue: 1,
        duration: 300,
        useNativeDriver: true,
      }),
    ]).start();

    setTimeout(() => {
      setShowResult(true);
      setIsMeasuring(false);
    }, 800);
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <Text style={styles.title}>Simulador de Multímetro</Text>
      <Text style={styles.subtitle}>
        Escolha o cenário e o modo correto do multímetro
      </Text>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>1. Selecione o Cenário</Text>
        <View style={styles.grid}>
          {SCENARIOS.map((scenario) => {
            const IconComponent = scenario.icon;
            const isSelected = selectedScenario === scenario.id;

            return (
              <TouchableOpacity
                key={scenario.id}
                style={[
                  styles.scenarioCard,
                  isSelected && styles.scenarioCardSelected,
                ]}
                onPress={() => {
                  setSelectedScenario(scenario.id);
                  setShowResult(false);
                }}
                activeOpacity={0.7}
              >
                <IconComponent
                  size={32}
                  color={isSelected ? Colors.primary : Colors.light.textSecondary}
                  strokeWidth={2}
                />
                <Text style={[styles.scenarioTitle, isSelected && styles.scenarioTitleSelected]}>
                  {scenario.title}
                </Text>
              </TouchableOpacity>
            );
          })}
        </View>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>2. Escolha o Modo do Multímetro</Text>
        <View style={styles.modeGrid}>
          {(Object.keys(MODE_INFO) as MultimeterMode[]).map((mode) => {
            const info = MODE_INFO[mode];
            const IconComponent = info.icon;
            const isSelected = selectedMode === mode;

            return (
              <TouchableOpacity
                key={mode}
                style={[
                  styles.modeButton,
                  isSelected && styles.modeButtonSelected,
                ]}
                onPress={() => {
                  setSelectedMode(mode);
                  setShowResult(false);
                }}
                activeOpacity={0.7}
              >
                <IconComponent
                  size={24}
                  color={isSelected ? '#FFFFFF' : Colors.primary}
                  strokeWidth={2}
                />
                <Text style={[styles.modeLabel, isSelected && styles.modeLabelSelected]}>
                  {info.label}
                </Text>
              </TouchableOpacity>
            );
          })}
        </View>
      </View>

      <TouchableOpacity
        style={[styles.measureButton, isMeasuring && styles.measureButtonActive]}
        onPress={handleMeasure}
        disabled={isMeasuring}
        activeOpacity={0.8}
      >
        <Animated.View style={{ transform: [{ scale: pulseAnim }] }}>
          <Text style={styles.measureButtonText}>
            {isMeasuring ? 'Medindo...' : 'Realizar Medição'}
          </Text>
        </Animated.View>
      </TouchableOpacity>

      {showResult && (
        <View
          style={[
            styles.resultCard,
            isCorrectMode ? styles.resultSuccess : styles.resultError,
          ]}
        >
          {isCorrectMode ? (
            <>
              <CheckCircle2 size={48} color={Colors.success} strokeWidth={2} />
              <Text style={styles.resultTitle}>Correto!</Text>
              <Text style={styles.resultReading}>{currentScenario.reading}</Text>
              <Text style={styles.resultDescription}>
                Você selecionou o modo correto para medir {currentScenario.title.toLowerCase()}.
              </Text>
            </>
          ) : (
            <>
              <XCircle size={48} color={Colors.danger} strokeWidth={2} />
              <Text style={styles.resultTitle}>Modo Incorreto!</Text>
              <Text style={styles.resultDescription}>
                Para medir {currentScenario.title.toLowerCase()}, você deve usar o modo:{' '}
                <Text style={styles.resultBold}>
                  {MODE_INFO[currentScenario.correctMode].label}
                </Text>
              </Text>
            </>
          )}
        </View>
      )}

      <View style={styles.tipsSection}>
        <Text style={styles.tipsTitle}>💡 Dicas de Segurança</Text>
        {currentScenario.tips.map((tip, index) => (
          <View key={index} style={styles.tipItem}>
            <View style={styles.tipBullet} />
            <Text style={styles.tipText}>{tip}</Text>
          </View>
        ))}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.light.background,
  },
  content: {
    padding: 20,
    paddingBottom: 40,
  },
  title: {
    fontSize: 24,
    fontWeight: '700' as const,
    color: Colors.light.text,
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    color: Colors.light.textSecondary,
    marginBottom: 24,
  },
  section: {
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600' as const,
    color: Colors.light.text,
    marginBottom: 12,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
  },
  scenarioCard: {
    flex: 1,
    minWidth: '45%',
    backgroundColor: Colors.light.card,
    borderRadius: 12,
    padding: 16,
    alignItems: 'center',
    borderWidth: 2,
    borderColor: Colors.light.border,
  },
  scenarioCardSelected: {
    borderColor: Colors.primary,
    backgroundColor: Colors.primary + '10',
  },
  scenarioTitle: {
    fontSize: 14,
    fontWeight: '600' as const,
    color: Colors.light.textSecondary,
    marginTop: 8,
    textAlign: 'center',
  },
  scenarioTitleSelected: {
    color: Colors.primary,
  },
  modeGrid: {
    gap: 12,
  },
  modeButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.light.card,
    borderRadius: 12,
    padding: 16,
    borderWidth: 2,
    borderColor: Colors.primary,
    gap: 12,
  },
  modeButtonSelected: {
    backgroundColor: Colors.primary,
    borderColor: Colors.primary,
  },
  modeLabel: {
    fontSize: 16,
    fontWeight: '600' as const,
    color: Colors.primary,
  },
  modeLabelSelected: {
    color: '#FFFFFF',
  },
  measureButton: {
    backgroundColor: Colors.secondary,
    borderRadius: 12,
    padding: 18,
    alignItems: 'center',
    marginTop: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 4,
  },
  measureButtonActive: {
    opacity: 0.7,
  },
  measureButtonText: {
    fontSize: 18,
    fontWeight: '700' as const,
    color: '#1E1E1E',
  },
  resultCard: {
    marginTop: 20,
    backgroundColor: Colors.light.card,
    borderRadius: 16,
    padding: 24,
    alignItems: 'center',
    borderWidth: 2,
  },
  resultSuccess: {
    borderColor: Colors.success,
    backgroundColor: Colors.success + '10',
  },
  resultError: {
    borderColor: Colors.danger,
    backgroundColor: Colors.danger + '10',
  },
  resultTitle: {
    fontSize: 22,
    fontWeight: '700' as const,
    color: Colors.light.text,
    marginTop: 12,
    marginBottom: 8,
  },
  resultReading: {
    fontSize: 32,
    fontWeight: '700' as const,
    color: Colors.primary,
    marginBottom: 12,
  },
  resultDescription: {
    fontSize: 16,
    color: Colors.light.textSecondary,
    textAlign: 'center',
    lineHeight: 22,
  },
  resultBold: {
    fontWeight: '700' as const,
    color: Colors.light.text,
  },
  tipsSection: {
    marginTop: 24,
    backgroundColor: Colors.primary + '10',
    borderRadius: 12,
    padding: 16,
  },
  tipsTitle: {
    fontSize: 16,
    fontWeight: '600' as const,
    color: Colors.light.text,
    marginBottom: 12,
  },
  tipItem: {
    flexDirection: 'row',
    marginBottom: 8,
    paddingLeft: 4,
  },
  tipBullet: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: Colors.primary,
    marginTop: 7,
    marginRight: 12,
  },
  tipText: {
    flex: 1,
    fontSize: 14,
    color: Colors.light.textSecondary,
    lineHeight: 20,
  },
});
