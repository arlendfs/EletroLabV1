import React, { useState } from 'react';
import {
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import Svg, { Circle, Line, Rect, Text as SvgText } from 'react-native-svg';
import { Lightbulb, Info } from 'lucide-react-native';
import Colors from '@/constants/colors';

type SwitchType = 'simples' | 'duplo' | 'triplo' | 'fourway';

export default function InterruptoresScreen() {
  const [switchType, setSwitchType] = useState<SwitchType>('simples');
  const [switch1, setSwitch1] = useState<boolean>(false);
  const [switch2, setSwitch2] = useState<boolean>(false);
  const [switch3, setSwitch3] = useState<boolean>(false);

  const renderSimplesSwitch = () => {
    return (
      <View>
        <Svg width="100%" height="250" viewBox="0 0 300 250">
          <Rect x="30" y="100" width="40" height="40" fill="#4B5563" stroke="#1F2937" strokeWidth="2" rx="4" />
          <SvgText x="50" y="125" fill="#FFF" fontSize="12" textAnchor="middle">127V</SvgText>
          
          <Line x1="70" y1="120" x2="100" y2="120" stroke={Colors.electricity.phase} strokeWidth="3" />
          
          <Rect 
            x="100" 
            y="100" 
            width="50" 
            height="40" 
            fill={switch1 ? '#10B981' : '#EF4444'} 
            stroke="#1F2937" 
            strokeWidth="2" 
            rx="4" 
          />
          <SvgText x="125" y="125" fill="#FFF" fontSize="12" textAnchor="middle" fontWeight="bold">
            {switch1 ? 'ON' : 'OFF'}
          </SvgText>
          
          <Line x1="150" y1="120" x2="190" y2="120" stroke={switch1 ? Colors.electricity.phase : '#64748B'} strokeWidth="3" />
          
          <Circle cx="210" cy="120" r="20" fill={switch1 ? '#FCD34D' : '#64748B'} stroke="#1F2937" strokeWidth="2" />
          <Line x1="203" y1="113" x2="217" y2="127" stroke="#1F2937" strokeWidth="2" />
          <Line x1="203" y1="127" x2="217" y2="113" stroke="#1F2937" strokeWidth="2" />
          
          <Line x1="230" y1="120" x2="260" y2="120" stroke={switch1 ? Colors.electricity.neutral : '#64748B'} strokeWidth="3" />
          <Line x1="260" y1="120" x2="260" y2="180" stroke={switch1 ? Colors.electricity.neutral : '#64748B'} strokeWidth="3" />
          <Line x1="50" y1="180" x2="260" y2="180" stroke={Colors.electricity.neutral} strokeWidth="3" />
          <Line x1="50" y1="140" x2="50" y2="180" stroke={Colors.electricity.neutral} strokeWidth="3" />
        </Svg>

        <TouchableOpacity
          style={[styles.interruptorButton, switch1 && styles.interruptorButtonOn]}
          onPress={() => setSwitch1(!switch1)}
          activeOpacity={0.8}
        >
          <Lightbulb size={20} color="#FFF" fill={switch1 ? '#FFF' : 'transparent'} />
          <Text style={styles.interruptorButtonText}>
            {switch1 ? 'Desligar Lâmpada' : 'Ligar Lâmpada'}
          </Text>
        </TouchableOpacity>
      </View>
    );
  };

  const renderDuploSwitch = () => {
    return (
      <View>
        <Svg width="100%" height="320" viewBox="0 0 300 320">
          <Rect x="30" y="140" width="40" height="40" fill="#4B5563" stroke="#1F2937" strokeWidth="2" rx="4" />
          <SvgText x="50" y="165" fill="#FFF" fontSize="12" textAnchor="middle">127V</SvgText>
          
          <Line x1="70" y1="160" x2="95" y2="160" stroke={Colors.electricity.phase} strokeWidth="3" />
          <Line x1="95" y1="160" x2="95" y2="110" stroke={Colors.electricity.phase} strokeWidth="3" />
          <Line x1="95" y1="160" x2="95" y2="210" stroke={Colors.electricity.phase} strokeWidth="3" />
          
          <Rect x="95" y="90" width="50" height="35" fill={switch1 ? '#10B981' : '#EF4444'} stroke="#1F2937" strokeWidth="2" rx="4" />
          <SvgText x="120" y="112" fill="#FFF" fontSize="11" textAnchor="middle" fontWeight="bold">INT1</SvgText>
          <Line x1="95" y1="107" x2="95" y2="110" stroke={Colors.electricity.phase} strokeWidth="3" />
          <Line x1="145" y1="107" x2="175" y2="107" stroke={switch1 ? Colors.electricity.phase : '#64748B'} strokeWidth="3" />
          
          <Circle cx="195" cy="107" r="18" fill={switch1 ? '#FCD34D' : '#64748B'} stroke="#1F2937" strokeWidth="2" />
          <Line x1="189" y1="101" x2="201" y2="113" stroke="#1F2937" strokeWidth="2" />
          <Line x1="189" y1="113" x2="201" y2="101" stroke="#1F2937" strokeWidth="2" />
          
          <Rect x="95" y="195" width="50" height="35" fill={switch2 ? '#10B981' : '#EF4444'} stroke="#1F2937" strokeWidth="2" rx="4" />
          <SvgText x="120" y="217" fill="#FFF" fontSize="11" textAnchor="middle" fontWeight="bold">INT2</SvgText>
          <Line x1="95" y1="212" x2="95" y2="210" stroke={Colors.electricity.phase} strokeWidth="3" />
          <Line x1="145" y1="212" x2="175" y2="212" stroke={switch2 ? Colors.electricity.phase : '#64748B'} strokeWidth="3" />
          
          <Circle cx="195" cy="212" r="18" fill={switch2 ? '#FCD34D' : '#64748B'} stroke="#1F2937" strokeWidth="2" />
          <Line x1="189" y1="206" x2="201" y2="218" stroke="#1F2937" strokeWidth="2" />
          <Line x1="189" y1="218" x2="201" y2="206" stroke="#1F2937" strokeWidth="2" />
          
          <Line x1="213" y1="107" x2="240" y2="107" stroke={switch1 ? Colors.electricity.neutral : '#64748B'} strokeWidth="3" />
          <Line x1="213" y1="212" x2="240" y2="212" stroke={switch2 ? Colors.electricity.neutral : '#64748B'} strokeWidth="3" />
          <Line x1="240" y1="107" x2="240" y2="250" stroke={Colors.electricity.neutral} strokeWidth="3" />
          <Line x1="240" y1="212" x2="240" y2="250" stroke={Colors.electricity.neutral} strokeWidth="3" />
          <Line x1="50" y1="250" x2="240" y2="250" stroke={Colors.electricity.neutral} strokeWidth="3" />
          <Line x1="50" y1="180" x2="50" y2="250" stroke={Colors.electricity.neutral} strokeWidth="3" />
        </Svg>

        <View style={styles.controlsRow}>
          <TouchableOpacity
            style={[styles.smallButton, switch1 && styles.smallButtonOn]}
            onPress={() => setSwitch1(!switch1)}
            activeOpacity={0.8}
          >
            <Text style={styles.smallButtonText}>Interruptor 1</Text>
            <Text style={styles.smallButtonStatus}>{switch1 ? 'ON' : 'OFF'}</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.smallButton, switch2 && styles.smallButtonOn]}
            onPress={() => setSwitch2(!switch2)}
            activeOpacity={0.8}
          >
            <Text style={styles.smallButtonText}>Interruptor 2</Text>
            <Text style={styles.smallButtonStatus}>{switch2 ? 'ON' : 'OFF'}</Text>
          </TouchableOpacity>
        </View>
      </View>
    );
  };

  const renderTriploSwitch = () => {
    return (
      <View>
        <Svg width="100%" height="380" viewBox="0 0 300 380">
          <Rect x="30" y="170" width="40" height="40" fill="#4B5563" stroke="#1F2937" strokeWidth="2" rx="4" />
          <SvgText x="50" y="195" fill="#FFF" fontSize="12" textAnchor="middle">127V</SvgText>
          
          <Line x1="70" y1="190" x2="90" y2="190" stroke={Colors.electricity.phase} strokeWidth="3" />
          <Line x1="90" y1="190" x2="90" y2="90" stroke={Colors.electricity.phase} strokeWidth="3" />
          <Line x1="90" y1="190" x2="90" y2="190" stroke={Colors.electricity.phase} strokeWidth="3" />
          <Line x1="90" y1="190" x2="90" y2="290" stroke={Colors.electricity.phase} strokeWidth="3" />
          
          <Rect x="90" y="70" width="45" height="32" fill={switch1 ? '#10B981' : '#EF4444'} stroke="#1F2937" strokeWidth="2" rx="4" />
          <SvgText x="112" y="90" fill="#FFF" fontSize="10" textAnchor="middle" fontWeight="bold">INT1</SvgText>
          <Line x1="135" y1="86" x2="165" y2="86" stroke={switch1 ? Colors.electricity.phase : '#64748B'} strokeWidth="3" />
          <Circle cx="180" cy="86" r="16" fill={switch1 ? '#FCD34D' : '#64748B'} stroke="#1F2937" strokeWidth="2" />
          <Line x1="174" y1="80" x2="186" y2="92" stroke="#1F2937" strokeWidth="2" />
          <Line x1="174" y1="92" x2="186" y2="80" stroke="#1F2937" strokeWidth="2" />
          
          <Rect x="90" y="174" width="45" height="32" fill={switch2 ? '#10B981' : '#EF4444'} stroke="#1F2937" strokeWidth="2" rx="4" />
          <SvgText x="112" y="194" fill="#FFF" fontSize="10" textAnchor="middle" fontWeight="bold">INT2</SvgText>
          <Line x1="135" y1="190" x2="165" y2="190" stroke={switch2 ? Colors.electricity.phase : '#64748B'} strokeWidth="3" />
          <Circle cx="180" cy="190" r="16" fill={switch2 ? '#FCD34D' : '#64748B'} stroke="#1F2937" strokeWidth="2" />
          <Line x1="174" y1="184" x2="186" y2="196" stroke="#1F2937" strokeWidth="2" />
          <Line x1="174" y1="196" x2="186" y2="184" stroke="#1F2937" strokeWidth="2" />
          
          <Rect x="90" y="278" width="45" height="32" fill={switch3 ? '#10B981' : '#EF4444'} stroke="#1F2937" strokeWidth="2" rx="4" />
          <SvgText x="112" y="298" fill="#FFF" fontSize="10" textAnchor="middle" fontWeight="bold">INT3</SvgText>
          <Line x1="135" y1="294" x2="165" y2="294" stroke={switch3 ? Colors.electricity.phase : '#64748B'} strokeWidth="3" />
          <Circle cx="180" cy="294" r="16" fill={switch3 ? '#FCD34D' : '#64748B'} stroke="#1F2937" strokeWidth="2" />
          <Line x1="174" y1="288" x2="186" y2="300" stroke="#1F2937" strokeWidth="2" />
          <Line x1="174" y1="300" x2="186" y2="288" stroke="#1F2937" strokeWidth="2" />
          
          <Line x1="196" y1="86" x2="220" y2="86" stroke={switch1 ? Colors.electricity.neutral : '#64748B'} strokeWidth="3" />
          <Line x1="196" y1="190" x2="220" y2="190" stroke={switch2 ? Colors.electricity.neutral : '#64748B'} strokeWidth="3" />
          <Line x1="196" y1="294" x2="220" y2="294" stroke={switch3 ? Colors.electricity.neutral : '#64748B'} strokeWidth="3" />
          <Line x1="220" y1="86" x2="220" y2="320" stroke={Colors.electricity.neutral} strokeWidth="3" />
          <Line x1="220" y1="190" x2="220" y2="320" stroke={Colors.electricity.neutral} strokeWidth="3" />
          <Line x1="220" y1="294" x2="220" y2="320" stroke={Colors.electricity.neutral} strokeWidth="3" />
          <Line x1="50" y1="320" x2="220" y2="320" stroke={Colors.electricity.neutral} strokeWidth="3" />
          <Line x1="50" y1="210" x2="50" y2="320" stroke={Colors.electricity.neutral} strokeWidth="3" />
        </Svg>

        <View style={styles.controlsColumn}>
          <TouchableOpacity
            style={[styles.smallButton, switch1 && styles.smallButtonOn]}
            onPress={() => setSwitch1(!switch1)}
            activeOpacity={0.8}
          >
            <Text style={styles.smallButtonText}>Interruptor 1</Text>
            <Text style={styles.smallButtonStatus}>{switch1 ? 'ON' : 'OFF'}</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.smallButton, switch2 && styles.smallButtonOn]}
            onPress={() => setSwitch2(!switch2)}
            activeOpacity={0.8}
          >
            <Text style={styles.smallButtonText}>Interruptor 2</Text>
            <Text style={styles.smallButtonStatus}>{switch2 ? 'ON' : 'OFF'}</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.smallButton, switch3 && styles.smallButtonOn]}
            onPress={() => setSwitch3(!switch3)}
            activeOpacity={0.8}
          >
            <Text style={styles.smallButtonText}>Interruptor 3</Text>
            <Text style={styles.smallButtonStatus}>{switch3 ? 'ON' : 'OFF'}</Text>
          </TouchableOpacity>
        </View>
      </View>
    );
  };

  const renderFourWaySwitch = () => {
    const lampOn = switch1 === switch2;
    
    return (
      <View>
        <Svg width="100%" height="280" viewBox="0 0 350 280">
          <Rect x="30" y="120" width="40" height="40" fill="#4B5563" stroke="#1F2937" strokeWidth="2" rx="4" />
          <SvgText x="50" y="145" fill="#FFF" fontSize="12" textAnchor="middle">127V</SvgText>
          
          <Line x1="70" y1="140" x2="95" y2="140" stroke={Colors.electricity.phase} strokeWidth="3" />
          
          <Rect x="95" y="120" width="45" height="40" fill={switch1 ? '#10B981' : '#EF4444'} stroke="#1F2937" strokeWidth="2" rx="4" />
          <SvgText x="117" y="145" fill="#FFF" fontSize="10" textAnchor="middle" fontWeight="bold">INT A</SvgText>
          
          <Line x1="140" y1="130" x2="165" y2="130" stroke={switch1 ? Colors.electricity.phase : '#64748B'} strokeWidth="3" />
          <Line x1="140" y1="150" x2="165" y2="150" stroke={!switch1 ? Colors.electricity.phase : '#64748B'} strokeWidth="3" />
          
          <Rect x="165" y="120" width="45" height="40" fill={switch2 ? '#10B981' : '#EF4444'} stroke="#1F2937" strokeWidth="2" rx="4" />
          <SvgText x="187" y="145" fill="#FFF" fontSize="10" textAnchor="middle" fontWeight="bold">INT B</SvgText>
          
          <Line x1="210" y1="140" x2="240" y2="140" stroke={lampOn ? Colors.electricity.phase : '#64748B'} strokeWidth="3" />
          
          <Circle cx="260" cy="140" r="20" fill={lampOn ? '#FCD34D' : '#64748B'} stroke="#1F2937" strokeWidth="2" />
          <Line x1="253" y1="133" x2="267" y2="147" stroke="#1F2937" strokeWidth="2" />
          <Line x1="253" y1="147" x2="267" y2="133" stroke="#1F2937" strokeWidth="2" />
          
          <Line x1="280" y1="140" x2="305" y2="140" stroke={lampOn ? Colors.electricity.neutral : '#64748B'} strokeWidth="3" />
          <Line x1="305" y1="140" x2="305" y2="200" stroke={Colors.electricity.neutral} strokeWidth="3" />
          <Line x1="50" y1="200" x2="305" y2="200" stroke={Colors.electricity.neutral} strokeWidth="3" />
          <Line x1="50" y1="160" x2="50" y2="200" stroke={Colors.electricity.neutral} strokeWidth="3" />
        </Svg>

        <View style={styles.controlsRow}>
          <TouchableOpacity
            style={[styles.smallButton, switch1 && styles.smallButtonOn]}
            onPress={() => setSwitch1(!switch1)}
            activeOpacity={0.8}
          >
            <Text style={styles.smallButtonText}>Interruptor A</Text>
            <Text style={styles.smallButtonStatus}>{switch1 ? 'ON' : 'OFF'}</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.smallButton, switch2 && styles.smallButtonOn]}
            onPress={() => setSwitch2(!switch2)}
            activeOpacity={0.8}
          >
            <Text style={styles.smallButtonText}>Interruptor B</Text>
            <Text style={styles.smallButtonStatus}>{switch2 ? 'ON' : 'OFF'}</Text>
          </TouchableOpacity>
        </View>

        <View style={[styles.infoBox, { marginTop: 16, backgroundColor: '#FCD34D20', borderColor: '#FCD34D50' }]}>
          <Text style={styles.infoText}>
            <Text style={{ fontWeight: '600' as const }}>Lâmpada {lampOn ? 'ACESA ✓' : 'APAGADA ✗'}</Text>
            {'\n'}A lâmpada acende quando ambos os interruptores estão na mesma posição.
          </Text>
        </View>
      </View>
    );
  };

  const resetSwitches = () => {
    setSwitch1(false);
    setSwitch2(false);
    setSwitch3(false);
  };

  const getInfo = () => {
    switch (switchType) {
      case 'simples':
        return {
          title: 'Interruptor Simples',
          description: 'Controla uma única lâmpada ou ponto de luz. É o tipo mais comum em residências. Possui apenas dois terminais: entrada da fase e saída para a lâmpada.',
          applications: ['Quartos', 'Salas pequenas', 'Banheiros', 'Cozinhas']
        };
      case 'duplo':
        return {
          title: 'Interruptor Duplo (Paralelo)',
          description: 'Dois interruptores independentes em uma única caixa. Cada um controla uma lâmpada diferente. Economiza espaço e facilita a instalação.',
          applications: ['Salas com múltiplas luzes', 'Quartos grandes', 'Corredores', 'Áreas gourmet']
        };
      case 'triplo':
        return {
          title: 'Interruptor Triplo (Paralelo)',
          description: 'Três interruptores independentes na mesma caixa. Ideal para ambientes com múltiplos pontos de luz que precisam ser controlados separadamente.',
          applications: ['Salas grandes', 'Cozinhas amplas', 'Escritórios', 'Lojas']
        };
      case 'fourway':
        return {
          title: 'Interruptor Three-Way (Paralelo)',
          description: 'Sistema com dois interruptores que controlam a mesma lâmpada de pontos diferentes. A lâmpada acende/apaga independente da posição inicial. Muito usado em escadas e corredores longos.',
          applications: ['Escadas', 'Corredores longos', 'Salas com múltiplas entradas', 'Garagens']
        };
    }
  };

  const info = getInfo();

  return (
    <View style={styles.container}>
      <ScrollView 
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.tabs}>
          <TouchableOpacity
            style={[styles.tab, switchType === 'simples' && styles.tabActive]}
            onPress={() => { setSwitchType('simples'); resetSwitches(); }}
            activeOpacity={0.7}
          >
            <Text style={[styles.tabText, switchType === 'simples' && styles.tabTextActive]}>
              Simples
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.tab, switchType === 'duplo' && styles.tabActive]}
            onPress={() => { setSwitchType('duplo'); resetSwitches(); }}
            activeOpacity={0.7}
          >
            <Text style={[styles.tabText, switchType === 'duplo' && styles.tabTextActive]}>
              Duplo
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.tab, switchType === 'triplo' && styles.tabActive]}
            onPress={() => { setSwitchType('triplo'); resetSwitches(); }}
            activeOpacity={0.7}
          >
            <Text style={[styles.tabText, switchType === 'triplo' && styles.tabTextActive]}>
              Triplo
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.tab, switchType === 'fourway' && styles.tabActive]}
            onPress={() => { setSwitchType('fourway'); resetSwitches(); }}
            activeOpacity={0.7}
          >
            <Text style={[styles.tabText, switchType === 'fourway' && styles.tabTextActive]}>
              3-Way
            </Text>
          </TouchableOpacity>
        </View>

        <View style={styles.circuitContainer}>
          {switchType === 'simples' && renderSimplesSwitch()}
          {switchType === 'duplo' && renderDuploSwitch()}
          {switchType === 'triplo' && renderTriploSwitch()}
          {switchType === 'fourway' && renderFourWaySwitch()}
        </View>

        <View style={styles.infoBox}>
          <View style={styles.infoHeader}>
            <Info size={20} color="#06B6D4" />
            <Text style={styles.infoTitle}>{info.title}</Text>
          </View>
          <Text style={styles.infoText}>{info.description}</Text>
        </View>

        <View style={styles.applicationsBox}>
          <Text style={styles.applicationsTitle}>Aplicações Comuns:</Text>
          {info.applications.map((app, index) => (
            <Text key={index} style={styles.applicationItem}>• {app}</Text>
          ))}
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
    paddingVertical: 10,
    alignItems: 'center',
    borderRadius: 8,
  },
  tabActive: {
    backgroundColor: '#06B6D4',
  },
  tabText: {
    fontSize: 13,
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
    marginBottom: 20,
    borderWidth: 1,
    borderColor: Colors.light.border,
  },
  interruptorButton: {
    backgroundColor: '#EF4444',
    borderRadius: 12,
    padding: 16,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 16,
    gap: 8,
  },
  interruptorButtonOn: {
    backgroundColor: '#10B981',
  },
  interruptorButtonText: {
    fontSize: 16,
    fontWeight: '600' as const,
    color: '#FFFFFF',
  },
  controlsRow: {
    flexDirection: 'row',
    gap: 12,
    marginTop: 16,
  },
  controlsColumn: {
    gap: 12,
    marginTop: 16,
  },
  smallButton: {
    flex: 1,
    backgroundColor: '#EF4444',
    borderRadius: 12,
    padding: 14,
    alignItems: 'center',
  },
  smallButtonOn: {
    backgroundColor: '#10B981',
  },
  smallButtonText: {
    fontSize: 14,
    fontWeight: '600' as const,
    color: '#FFFFFF',
    marginBottom: 4,
  },
  smallButtonStatus: {
    fontSize: 12,
    fontWeight: '700' as const,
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
  applicationsBox: {
    backgroundColor: Colors.light.card,
    borderRadius: 16,
    padding: 16,
    borderWidth: 1,
    borderColor: Colors.light.border,
  },
  applicationsTitle: {
    fontSize: 16,
    fontWeight: '600' as const,
    color: Colors.light.text,
    marginBottom: 12,
  },
  applicationItem: {
    fontSize: 14,
    color: Colors.light.textSecondary,
    lineHeight: 24,
    marginBottom: 4,
  },
});
