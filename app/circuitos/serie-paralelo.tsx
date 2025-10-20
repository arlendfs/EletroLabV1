import React, { useState, useEffect } from 'react';
import {
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  Animated,
} from 'react-native';
import Svg, { Circle, Line, Rect, Text as SvgText } from 'react-native-svg';
import { Zap, ZapOff, Info } from 'lucide-react-native';
import Colors from '@/constants/colors';

type CircuitType = 'serie' | 'paralelo';

export default function SerieParaleloScreen() {
  const [circuitType, setCircuitType] = useState<CircuitType>('serie');
  const [isOn, setIsOn] = useState<boolean>(false);
  const [currentFlow] = useState(new Animated.Value(0));

  useEffect(() => {
    if (isOn) {
      Animated.loop(
        Animated.timing(currentFlow, {
          toValue: 1,
          duration: 2000,
          useNativeDriver: true,
        })
      ).start();
    } else {
      currentFlow.setValue(0);
    }
  }, [isOn, currentFlow]);

  const renderSerieCircuit = () => {
    return (
      <Svg width="100%" height="300" viewBox="0 0 300 300">
        <Rect x="30" y="130" width="40" height="40" fill="#4B5563" stroke="#1F2937" strokeWidth="2" rx="4" />
        <SvgText x="50" y="155" fill="#FFF" fontSize="12" textAnchor="middle">127V</SvgText>
        
        <Line x1="70" y1="150" x2="110" y2="150" stroke={isOn ? Colors.electricity.phase : '#64748B'} strokeWidth="3" />
        
        <Circle cx="130" cy="150" r="15" fill={isOn ? '#FCD34D' : '#64748B'} stroke="#1F2937" strokeWidth="2" />
        <Line x1="125" y1="145" x2="135" y2="155" stroke="#1F2937" strokeWidth="2" />
        <Line x1="125" y1="155" x2="135" y2="145" stroke="#1F2937" strokeWidth="2" />
        
        <Line x1="145" y1="150" x2="185" y2="150" stroke={isOn ? Colors.electricity.phase : '#64748B'} strokeWidth="3" />
        
        <Circle cx="205" cy="150" r="15" fill={isOn ? '#FCD34D' : '#64748B'} stroke="#1F2937" strokeWidth="2" />
        <Line x1="200" y1="145" x2="210" y2="155" stroke="#1F2937" strokeWidth="2" />
        <Line x1="200" y1="155" x2="210" y2="145" stroke="#1F2937" strokeWidth="2" />
        
        <Line x1="220" y1="150" x2="260" y2="150" stroke={isOn ? Colors.electricity.neutral : '#64748B'} strokeWidth="3" />
        
        <Rect x="30" y="50" width="60" height="30" fill={isOn ? '#10B981' : '#EF4444'} stroke="#1F2937" strokeWidth="2" rx="4" />
        <SvgText x="60" y="70" fill="#FFF" fontSize="12" textAnchor="middle" fontWeight="bold">
          {isOn ? 'ON' : 'OFF'}
        </SvgText>
        
        <Line x1="50" y1="80" x2="50" y2="130" stroke={isOn ? Colors.electricity.phase : '#64748B'} strokeWidth="3" />
        <Line x1="260" y1="150" x2="260" y2="200" stroke={isOn ? Colors.electricity.neutral : '#64748B'} strokeWidth="3" />
        <Line x1="50" y1="200" x2="260" y2="200" stroke={isOn ? Colors.electricity.neutral : '#64748B'} strokeWidth="3" />
        <Line x1="50" y1="170" x2="50" y2="200" stroke={isOn ? Colors.electricity.neutral : '#64748B'} strokeWidth="3" />
      </Svg>
    );
  };

  const renderParaleloCircuit = () => {
    return (
      <Svg width="100%" height="300" viewBox="0 0 300 300">
        <Rect x="30" y="130" width="40" height="40" fill="#4B5563" stroke="#1F2937" strokeWidth="2" rx="4" />
        <SvgText x="50" y="155" fill="#FFF" fontSize="12" textAnchor="middle">127V</SvgText>
        
        <Line x1="70" y1="150" x2="110" y2="150" stroke={isOn ? Colors.electricity.phase : '#64748B'} strokeWidth="3" />
        
        <Line x1="110" y1="150" x2="110" y2="120" stroke={isOn ? Colors.electricity.phase : '#64748B'} strokeWidth="3" />
        <Line x1="110" y1="150" x2="110" y2="180" stroke={isOn ? Colors.electricity.phase : '#64748B'} strokeWidth="3" />
        
        <Line x1="110" y1="120" x2="150" y2="120" stroke={isOn ? Colors.electricity.phase : '#64748B'} strokeWidth="3" />
        <Circle cx="170" cy="120" r="15" fill={isOn ? '#FCD34D' : '#64748B'} stroke="#1F2937" strokeWidth="2" />
        <Line x1="165" y1="115" x2="175" y2="125" stroke="#1F2937" strokeWidth="2" />
        <Line x1="165" y1="125" x2="175" y2="115" stroke="#1F2937" strokeWidth="2" />
        <Line x1="185" y1="120" x2="220" y2="120" stroke={isOn ? Colors.electricity.neutral : '#64748B'} strokeWidth="3" />
        
        <Line x1="110" y1="180" x2="150" y2="180" stroke={isOn ? Colors.electricity.phase : '#64748B'} strokeWidth="3" />
        <Circle cx="170" cy="180" r="15" fill={isOn ? '#FCD34D' : '#64748B'} stroke="#1F2937" strokeWidth="2" />
        <Line x1="165" y1="175" x2="175" y2="185" stroke="#1F2937" strokeWidth="2" />
        <Line x1="165" y1="185" x2="175" y2="175" stroke="#1F2937" strokeWidth="2" />
        <Line x1="185" y1="180" x2="220" y2="180" stroke={isOn ? Colors.electricity.neutral : '#64748B'} strokeWidth="3" />
        
        <Line x1="220" y1="120" x2="220" y2="180" stroke={isOn ? Colors.electricity.neutral : '#64748B'} strokeWidth="3" />
        <Line x1="220" y1="150" x2="260" y2="150" stroke={isOn ? Colors.electricity.neutral : '#64748B'} strokeWidth="3" />
        
        <Rect x="30" y="50" width="60" height="30" fill={isOn ? '#10B981' : '#EF4444'} stroke="#1F2937" strokeWidth="2" rx="4" />
        <SvgText x="60" y="70" fill="#FFF" fontSize="12" textAnchor="middle" fontWeight="bold">
          {isOn ? 'ON' : 'OFF'}
        </SvgText>
        
        <Line x1="50" y1="80" x2="50" y2="130" stroke={isOn ? Colors.electricity.phase : '#64748B'} strokeWidth="3" />
        <Line x1="260" y1="150" x2="260" y2="200" stroke={isOn ? Colors.electricity.neutral : '#64748B'} strokeWidth="3" />
        <Line x1="50" y1="200" x2="260" y2="200" stroke={isOn ? Colors.electricity.neutral : '#64748B'} strokeWidth="3" />
        <Line x1="50" y1="170" x2="50" y2="200" stroke={isOn ? Colors.electricity.neutral : '#64748B'} strokeWidth="3" />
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
            style={[styles.tab, circuitType === 'serie' && styles.tabActive]}
            onPress={() => {
              setCircuitType('serie');
              setIsOn(false);
            }}
            activeOpacity={0.7}
          >
            <Text style={[styles.tabText, circuitType === 'serie' && styles.tabTextActive]}>
              Circuito em Série
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.tab, circuitType === 'paralelo' && styles.tabActive]}
            onPress={() => {
              setCircuitType('paralelo');
              setIsOn(false);
            }}
            activeOpacity={0.7}
          >
            <Text style={[styles.tabText, circuitType === 'paralelo' && styles.tabTextActive]}>
              Circuito em Paralelo
            </Text>
          </TouchableOpacity>
        </View>

        <View style={styles.circuitContainer}>
          {circuitType === 'serie' ? renderSerieCircuit() : renderParaleloCircuit()}
        </View>

        <TouchableOpacity
          style={[styles.switchButton, isOn && styles.switchButtonOn]}
          onPress={() => setIsOn(!isOn)}
          activeOpacity={0.8}
        >
          {isOn ? (
            <>
              <Zap size={24} color="#FFF" fill="#FFF" />
              <Text style={styles.switchButtonText}>Desligar Circuito</Text>
            </>
          ) : (
            <>
              <ZapOff size={24} color="#FFF" />
              <Text style={styles.switchButtonText}>Ligar Circuito</Text>
            </>
          )}
        </TouchableOpacity>

        <View style={styles.infoBox}>
          <View style={styles.infoHeader}>
            <Info size={20} color="#06B6D4" />
            <Text style={styles.infoTitle}>
              {circuitType === 'serie' ? 'Circuito em Série' : 'Circuito em Paralelo'}
            </Text>
          </View>
          <Text style={styles.infoText}>
            {circuitType === 'serie' 
              ? 'No circuito em série, a corrente passa por todos os elementos em sequência. Se uma lâmpada queimar, todas se apagam, pois o circuito é interrompido.'
              : 'No circuito paralelo, cada lâmpada tem seu próprio caminho de corrente. Uma falha não apaga as demais, pois cada componente está ligado diretamente à fonte.'}
          </Text>
        </View>

        <View style={styles.advantagesBox}>
          <Text style={styles.advantagesTitle}>
            {circuitType === 'serie' ? 'Características:' : 'Características:'}
          </Text>
          {circuitType === 'serie' ? (
            <>
              <Text style={styles.advantageItem}>• A corrente é a mesma em todos os componentes</Text>
              <Text style={styles.advantageItem}>• A tensão total é dividida entre os componentes</Text>
              <Text style={styles.advantageItem}>• Se um componente falhar, todo o circuito é interrompido</Text>
              <Text style={styles.advantageItem}>• Usado em pisca-pisca de Natal antigos</Text>
            </>
          ) : (
            <>
              <Text style={styles.advantageItem}>• A tensão é a mesma em todos os componentes</Text>
              <Text style={styles.advantageItem}>• A corrente total é dividida entre os componentes</Text>
              <Text style={styles.advantageItem}>• Cada componente funciona independentemente</Text>
              <Text style={styles.advantageItem}>• Usado em instalações residenciais modernas</Text>
            </>
          )}
        </View>

        <View style={styles.legendBox}>
          <Text style={styles.legendTitle}>Legenda:</Text>
          <View style={styles.legendItem}>
            <View style={[styles.legendColor, { backgroundColor: Colors.electricity.phase }]} />
            <Text style={styles.legendText}>Fio Fase (energizado)</Text>
          </View>
          <View style={styles.legendItem}>
            <View style={[styles.legendColor, { backgroundColor: Colors.electricity.neutral }]} />
            <Text style={styles.legendText}>Fio Neutro (retorno)</Text>
          </View>
          <View style={styles.legendItem}>
            <View style={[styles.legendColor, { backgroundColor: '#FCD34D' }]} />
            <Text style={styles.legendText}>Lâmpada acesa</Text>
          </View>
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
  switchButton: {
    backgroundColor: '#EF4444',
    borderRadius: 12,
    padding: 16,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 20,
    gap: 8,
  },
  switchButtonOn: {
    backgroundColor: '#10B981',
  },
  switchButtonText: {
    fontSize: 16,
    fontWeight: '600' as const,
    color: '#FFFFFF',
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
  advantagesBox: {
    backgroundColor: Colors.light.card,
    borderRadius: 16,
    padding: 16,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: Colors.light.border,
  },
  advantagesTitle: {
    fontSize: 16,
    fontWeight: '600' as const,
    color: Colors.light.text,
    marginBottom: 12,
  },
  advantageItem: {
    fontSize: 14,
    color: Colors.light.textSecondary,
    lineHeight: 24,
    marginBottom: 4,
  },
  legendBox: {
    backgroundColor: Colors.light.card,
    borderRadius: 16,
    padding: 16,
    borderWidth: 1,
    borderColor: Colors.light.border,
  },
  legendTitle: {
    fontSize: 16,
    fontWeight: '600' as const,
    color: Colors.light.text,
    marginBottom: 12,
  },
  legendItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  legendColor: {
    width: 20,
    height: 20,
    borderRadius: 4,
    marginRight: 12,
    borderWidth: 1,
    borderColor: '#1F2937',
  },
  legendText: {
    fontSize: 14,
    color: Colors.light.textSecondary,
  },
});
