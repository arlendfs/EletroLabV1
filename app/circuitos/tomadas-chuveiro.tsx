import React, { useState } from 'react';
import {
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import Svg, { Circle, Line, Rect, Text as SvgText } from 'react-native-svg';
import { AlertCircle, Calculator, Info } from 'lucide-react-native';
import Colors from '@/constants/colors';

type CircuitType = 'tomadas-serie' | 'tomadas-paralelo' | 'chuveiro';

export default function TomadasChuveiroScreen() {
  const [circuitType, setCircuitType] = useState<CircuitType>('tomadas-paralelo');
  const [power, setPower] = useState<string>('5500');
  const [voltage, setVoltage] = useState<string>('220');

  const calculateCurrent = () => {
    const p = parseFloat(power) || 0;
    const v = parseFloat(voltage) || 220;
    return (p / v).toFixed(2);
  };

  const getRecommendedBreaker = () => {
    const current = parseFloat(calculateCurrent());
    if (current <= 10) return '10A';
    if (current <= 15) return '15A';
    if (current <= 20) return '20A';
    if (current <= 25) return '25A';
    if (current <= 30) return '30A';
    if (current <= 40) return '40A';
    return '50A';
  };

  const getWireGauge = () => {
    const current = parseFloat(calculateCurrent());
    if (current <= 10) return '1.5mm² (16 AWG)';
    if (current <= 15) return '2.5mm² (14 AWG)';
    if (current <= 20) return '4.0mm² (12 AWG)';
    if (current <= 25) return '6.0mm² (10 AWG)';
    if (current <= 30) return '10mm² (8 AWG)';
    if (current <= 40) return '16mm² (6 AWG)';
    return '25mm² (4 AWG)';
  };

  const renderTomadasSerie = () => {
    return (
      <Svg width="100%" height="280" viewBox="0 0 320 280">
        <Rect x="30" y="120" width="40" height="40" fill="#4B5563" stroke="#1F2937" strokeWidth="2" rx="4" />
        <SvgText x="50" y="145" fill="#FFF" fontSize="12" textAnchor="middle">220V</SvgText>
        
        <Line x1="70" y1="140" x2="100" y2="140" stroke={Colors.electricity.phase} strokeWidth="3" />
        
        <Rect x="100" y="120" width="35" height="40" fill="#F59E0B" stroke="#1F2937" strokeWidth="2" rx="4" />
        <Circle cx="108" cy="135" r="3" fill="#1F2937" />
        <Circle cx="127" cy="135" r="3" fill="#1F2937" />
        <Circle cx="117" cy="147" r="3" fill="#10B981" />
        
        <Line x1="135" y1="140" x2="165" y2="140" stroke="#F59E0B" strokeWidth="3" />
        
        <Rect x="165" y="120" width="35" height="40" fill="#F59E0B" stroke="#1F2937" strokeWidth="2" rx="4" />
        <Circle cx="173" cy="135" r="3" fill="#1F2937" />
        <Circle cx="192" cy="135" r="3" fill="#1F2937" />
        <Circle cx="182" cy="147" r="3" fill="#10B981" />
        
        <Line x1="200" y1="140" x2="270" y2="140" stroke={Colors.electricity.neutral} strokeWidth="3" />
        <Line x1="270" y1="140" x2="270" y2="200" stroke={Colors.electricity.neutral} strokeWidth="3" />
        <Line x1="50" y1="200" x2="270" y2="200" stroke={Colors.electricity.neutral} strokeWidth="3" />
        <Line x1="50" y1="160" x2="50" y2="200" stroke={Colors.electricity.neutral} strokeWidth="3" />
      </Svg>
    );
  };

  const renderTomadasParalelo = () => {
    return (
      <Svg width="100%" height="280" viewBox="0 0 320 280">
        <Rect x="30" y="120" width="40" height="40" fill="#4B5563" stroke="#1F2937" strokeWidth="2" rx="4" />
        <SvgText x="50" y="145" fill="#FFF" fontSize="12" textAnchor="middle">220V</SvgText>
        
        <Line x1="70" y1="140" x2="100" y2="140" stroke={Colors.electricity.phase} strokeWidth="3" />
        <Line x1="100" y1="140" x2="100" y2="95" stroke={Colors.electricity.phase} strokeWidth="3" />
        <Line x1="100" y1="140" x2="100" y2="185" stroke={Colors.electricity.phase} strokeWidth="3" />
        
        <Line x1="100" y1="95" x2="125" y2="95" stroke={Colors.electricity.phase} strokeWidth="3" />
        <Rect x="125" y="75" width="35" height="40" fill="#10B981" stroke="#1F2937" strokeWidth="2" rx="4" />
        <Circle cx="133" cy="90" r="3" fill="#1F2937" />
        <Circle cx="152" cy="90" r="3" fill="#1F2937" />
        <Circle cx="142" cy="102" r="3" fill="#10B981" />
        <Line x1="160" y1="95" x2="200" y2="95" stroke={Colors.electricity.neutral} strokeWidth="3" />
        
        <Line x1="100" y1="140" x2="125" y2="140" stroke={Colors.electricity.phase} strokeWidth="3" />
        <Rect x="125" y="120" width="35" height="40" fill="#10B981" stroke="#1F2937" strokeWidth="2" rx="4" />
        <Circle cx="133" cy="135" r="3" fill="#1F2937" />
        <Circle cx="152" cy="135" r="3" fill="#1F2937" />
        <Circle cx="142" cy="147" r="3" fill="#10B981" />
        <Line x1="160" y1="140" x2="200" y2="140" stroke={Colors.electricity.neutral} strokeWidth="3" />
        
        <Line x1="100" y1="185" x2="125" y2="185" stroke={Colors.electricity.phase} strokeWidth="3" />
        <Rect x="125" y="165" width="35" height="40" fill="#10B981" stroke="#1F2937" strokeWidth="2" rx="4" />
        <Circle cx="133" cy="180" r="3" fill="#1F2937" />
        <Circle cx="152" cy="180" r="3" fill="#1F2937" />
        <Circle cx="142" cy="192" r="3" fill="#10B981" />
        <Line x1="160" y1="185" x2="200" y2="185" stroke={Colors.electricity.neutral} strokeWidth="3" />
        
        <Line x1="200" y1="95" x2="200" y2="220" stroke={Colors.electricity.neutral} strokeWidth="3" />
        <Line x1="200" y1="140" x2="200" y2="220" stroke={Colors.electricity.neutral} strokeWidth="3" />
        <Line x1="200" y1="185" x2="200" y2="220" stroke={Colors.electricity.neutral} strokeWidth="3" />
        <Line x1="50" y1="220" x2="200" y2="220" stroke={Colors.electricity.neutral} strokeWidth="3" />
        <Line x1="50" y1="160" x2="50" y2="220" stroke={Colors.electricity.neutral} strokeWidth="3" />
      </Svg>
    );
  };

  const renderChuveiro = () => {
    return (
      <Svg width="100%" height="280" viewBox="0 0 320 280">
        <Rect x="30" y="120" width="40" height="40" fill="#4B5563" stroke="#1F2937" strokeWidth="2" rx="4" />
        <SvgText x="50" y="145" fill="#FFF" fontSize="12" textAnchor="middle">{voltage}V</SvgText>
        
        <Line x1="70" y1="140" x2="110" y2="140" stroke={Colors.electricity.phase} strokeWidth="4" />
        
        <Rect x="110" y="100" width="80" height="80" fill="#EF4444" stroke="#1F2937" strokeWidth="3" rx="8" />
        <SvgText x="150" y="135" fill="#FFF" fontSize="14" textAnchor="middle" fontWeight="bold">CHUVEIRO</SvgText>
        <SvgText x="150" y="155" fill="#FFF" fontSize="12" textAnchor="middle">{power}W</SvgText>
        
        <Line x1="190" y1="140" x2="240" y2="140" stroke={Colors.electricity.neutral} strokeWidth="4" />
        <Line x1="240" y1="140" x2="240" y2="200" stroke={Colors.electricity.neutral} strokeWidth="4" />
        <Line x1="50" y1="200" x2="240" y2="200" stroke={Colors.electricity.neutral} strokeWidth="4" />
        <Line x1="50" y1="160" x2="50" y2="200" stroke={Colors.electricity.neutral} strokeWidth="4" />
        
        <Rect x="90" y="30" width="120" height="50" fill="#FFC107" stroke="#1F2937" strokeWidth="2" rx="6" />
        <SvgText x="150" y="52" fill="#1F2937" fontSize="11" textAnchor="middle" fontWeight="bold">DISJUNTOR</SvgText>
        <SvgText x="150" y="68" fill="#1F2937" fontSize="13" textAnchor="middle" fontWeight="bold">{getRecommendedBreaker()}</SvgText>
        
        <Line x1="150" y1="80" x2="150" y2="100" stroke={Colors.electricity.phase} strokeWidth="4" />
        <Line x1="50" y1="120" x2="50" y2="30" stroke={Colors.electricity.phase} strokeWidth="4" />
        <Line x1="50" y1="30" x2="90" y2="30" stroke={Colors.electricity.phase} strokeWidth="4" />
        <Line x1="50" y1="55" x2="90" y2="55" stroke={Colors.electricity.phase} strokeWidth="4" />
      </Svg>
    );
  };

  return (
    <View style={styles.container}>
      <ScrollView 
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.tabs}>
          <TouchableOpacity
            style={[styles.tab, circuitType === 'tomadas-serie' && styles.tabActive]}
            onPress={() => setCircuitType('tomadas-serie')}
            activeOpacity={0.7}
          >
            <Text style={[styles.tabText, circuitType === 'tomadas-serie' && styles.tabTextActive]}>
              Série
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.tab, circuitType === 'tomadas-paralelo' && styles.tabActive]}
            onPress={() => setCircuitType('tomadas-paralelo')}
            activeOpacity={0.7}
          >
            <Text style={[styles.tabText, circuitType === 'tomadas-paralelo' && styles.tabTextActive]}>
              Paralelo
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.tab, circuitType === 'chuveiro' && styles.tabActive]}
            onPress={() => setCircuitType('chuveiro')}
            activeOpacity={0.7}
          >
            <Text style={[styles.tabText, circuitType === 'chuveiro' && styles.tabTextActive]}>
              Chuveiro
            </Text>
          </TouchableOpacity>
        </View>

        <View style={styles.circuitContainer}>
          {circuitType === 'tomadas-serie' && renderTomadasSerie()}
          {circuitType === 'tomadas-paralelo' && renderTomadasParalelo()}
          {circuitType === 'chuveiro' && renderChuveiro()}
        </View>

        {circuitType === 'chuveiro' && (
          <View style={styles.calculatorBox}>
            <View style={styles.calculatorHeader}>
              <Calculator size={20} color="#06B6D4" />
              <Text style={styles.calculatorTitle}>Calculadora de Chuveiro</Text>
            </View>
            
            <View style={styles.inputGroup}>
              <Text style={styles.inputLabel}>Potência do Chuveiro (W):</Text>
              <TextInput
                style={styles.input}
                value={power}
                onChangeText={setPower}
                keyboardType="numeric"
                placeholder="5500"
              />
            </View>

            <View style={styles.inputGroup}>
              <Text style={styles.inputLabel}>Tensão da Rede (V):</Text>
              <View style={styles.voltageButtons}>
                <TouchableOpacity
                  style={[styles.voltageButton, voltage === '127' && styles.voltageButtonActive]}
                  onPress={() => setVoltage('127')}
                  activeOpacity={0.7}
                >
                  <Text style={[styles.voltageButtonText, voltage === '127' && styles.voltageButtonTextActive]}>
                    127V
                  </Text>
                </TouchableOpacity>
                <TouchableOpacity
                  style={[styles.voltageButton, voltage === '220' && styles.voltageButtonActive]}
                  onPress={() => setVoltage('220')}
                  activeOpacity={0.7}
                >
                  <Text style={[styles.voltageButtonText, voltage === '220' && styles.voltageButtonTextActive]}>
                    220V
                  </Text>
                </TouchableOpacity>
              </View>
            </View>

            <View style={styles.resultsBox}>
              <Text style={styles.resultsTitle}>Resultados:</Text>
              <View style={styles.resultRow}>
                <Text style={styles.resultLabel}>Corrente (I):</Text>
                <Text style={styles.resultValue}>{calculateCurrent()} A</Text>
              </View>
              <View style={styles.resultRow}>
                <Text style={styles.resultLabel}>Disjuntor recomendado:</Text>
                <Text style={styles.resultValue}>{getRecommendedBreaker()}</Text>
              </View>
              <View style={styles.resultRow}>
                <Text style={styles.resultLabel}>Bitola do fio:</Text>
                <Text style={styles.resultValue}>{getWireGauge()}</Text>
              </View>
            </View>

            <View style={styles.formulaBox}>
              <Text style={styles.formulaTitle}>Fórmula utilizada:</Text>
              <Text style={styles.formulaText}>I = P ÷ V</Text>
              <Text style={styles.formulaDescription}>
                I = Corrente (A){'\n'}
                P = Potência (W){'\n'}
                V = Tensão (V)
              </Text>
            </View>
          </View>
        )}

        <View style={styles.infoBox}>
          <View style={styles.infoHeader}>
            <Info size={20} color="#06B6D4" />
            <Text style={styles.infoTitle}>
              {circuitType === 'tomadas-serie' && 'Tomadas em Série'}
              {circuitType === 'tomadas-paralelo' && 'Tomadas em Paralelo'}
              {circuitType === 'chuveiro' && 'Instalação de Chuveiro'}
            </Text>
          </View>
          <Text style={styles.infoText}>
            {circuitType === 'tomadas-serie' && 
              '⚠️ ATENÇÃO: Ligar tomadas em série é PERIGOSO e NÃO recomendado! A tensão é dividida entre as tomadas, causando sobrecarga e risco de incêndio. Equipamentos podem queimar.'
            }
            {circuitType === 'tomadas-paralelo' && 
              '✓ Tomadas em paralelo é o padrão correto para instalações residenciais. Cada tomada recebe a tensão total da rede e funciona independentemente das outras.'
            }
            {circuitType === 'chuveiro' && 
              'Chuveiros elétricos consomem muita potência e precisam de circuito exclusivo, disjuntor adequado e fio de bitola correta. Use sempre um eletricista qualificado.'
            }
          </Text>
        </View>

        {circuitType === 'tomadas-serie' && (
          <View style={styles.warningBox}>
            <AlertCircle size={20} color="#EF4444" />
            <View style={{ flex: 1 }}>
              <Text style={styles.warningTitle}>PERIGO! Não faça isso em casa!</Text>
              <Text style={styles.warningText}>
                Este exemplo é apenas educacional. Tomadas em série causam:
                {'\n'}• Queda de tensão
                {'\n'}• Sobrecarga nos fios
                {'\n'}• Risco de incêndio
                {'\n'}• Danos aos aparelhos
              </Text>
            </View>
          </View>
        )}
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
  tabs: {
    flexDirection: 'row',
    backgroundColor: Colors.light.card,
    borderRadius: 12,
    padding: 4,
    marginBottom: 20,
    borderWidth: 1,
    borderColor: Colors.light.border,
  },
  tab: {
    flex: 1,
    paddingVertical: 12,
    alignItems: 'center',
    borderRadius: 8,
  },
  tabActive: {
    backgroundColor: '#06B6D4',
  },
  tabText: {
    fontSize: 14,
    fontWeight: '600' as const,
    color: Colors.light.textSecondary,
  },
  tabTextActive: {
    color: '#FFFFFF',
  },
  circuitContainer: {
    backgroundColor: Colors.light.card,
    borderRadius: 16,
    padding: 16,
    alignItems: 'center',
    marginBottom: 20,
    borderWidth: 1,
    borderColor: Colors.light.border,
  },
  calculatorBox: {
    backgroundColor: Colors.light.card,
    borderRadius: 16,
    padding: 16,
    marginBottom: 20,
    borderWidth: 1,
    borderColor: Colors.light.border,
  },
  calculatorHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 16,
  },
  calculatorTitle: {
    fontSize: 16,
    fontWeight: '600' as const,
    color: Colors.light.text,
  },
  inputGroup: {
    marginBottom: 16,
  },
  inputLabel: {
    fontSize: 14,
    fontWeight: '600' as const,
    color: Colors.light.text,
    marginBottom: 8,
  },
  input: {
    backgroundColor: Colors.light.background,
    borderWidth: 1,
    borderColor: Colors.light.border,
    borderRadius: 8,
    padding: 12,
    fontSize: 16,
    color: Colors.light.text,
  },
  voltageButtons: {
    flexDirection: 'row',
    gap: 12,
  },
  voltageButton: {
    flex: 1,
    paddingVertical: 12,
    borderRadius: 8,
    backgroundColor: Colors.light.background,
    borderWidth: 1,
    borderColor: Colors.light.border,
    alignItems: 'center',
  },
  voltageButtonActive: {
    backgroundColor: '#06B6D4',
    borderColor: '#06B6D4',
  },
  voltageButtonText: {
    fontSize: 16,
    fontWeight: '600' as const,
    color: Colors.light.textSecondary,
  },
  voltageButtonTextActive: {
    color: '#FFFFFF',
  },
  resultsBox: {
    backgroundColor: '#10B98110',
    borderRadius: 12,
    padding: 16,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: '#10B98130',
  },
  resultsTitle: {
    fontSize: 16,
    fontWeight: '600' as const,
    color: Colors.light.text,
    marginBottom: 12,
  },
  resultRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  resultLabel: {
    fontSize: 14,
    color: Colors.light.textSecondary,
  },
  resultValue: {
    fontSize: 16,
    fontWeight: '700' as const,
    color: '#10B981',
  },
  formulaBox: {
    backgroundColor: Colors.light.background,
    borderRadius: 12,
    padding: 16,
    borderWidth: 1,
    borderColor: Colors.light.border,
  },
  formulaTitle: {
    fontSize: 14,
    fontWeight: '600' as const,
    color: Colors.light.text,
    marginBottom: 8,
  },
  formulaText: {
    fontSize: 20,
    fontWeight: '700' as const,
    color: '#06B6D4',
    marginBottom: 8,
    textAlign: 'center',
  },
  formulaDescription: {
    fontSize: 13,
    color: Colors.light.textSecondary,
    lineHeight: 20,
  },
  infoBox: {
    backgroundColor: '#06B6D410',
    borderRadius: 16,
    padding: 16,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: '#06B6D430',
  },
  infoHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 8,
  },
  infoTitle: {
    fontSize: 16,
    fontWeight: '600' as const,
    color: Colors.light.text,
  },
  infoText: {
    fontSize: 14,
    color: Colors.light.textSecondary,
    lineHeight: 22,
  },
  warningBox: {
    backgroundColor: '#FEE2E2',
    borderRadius: 16,
    padding: 16,
    flexDirection: 'row',
    gap: 12,
    borderWidth: 1,
    borderColor: '#FCA5A5',
  },
  warningTitle: {
    fontSize: 16,
    fontWeight: '700' as const,
    color: '#EF4444',
    marginBottom: 8,
  },
  warningText: {
    fontSize: 14,
    color: '#991B1B',
    lineHeight: 22,
  },
});
