import React, { useState } from 'react';
import {
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import Svg, { Circle, Line, Rect, Text as SvgText, Path } from 'react-native-svg';
import { Lightbulb, Plug, ToggleLeft, Info, Zap } from 'lucide-react-native';
import Colors from '@/constants/colors';

type ElementType = 'lamp' | 'outlet' | 'switch' | null;

interface PlantElement {
  id: number;
  type: ElementType;
  x: number;
  y: number;
}

export default function PlantaScreen() {
  const [selectedTool, setSelectedTool] = useState<ElementType>(null);
  const [elements, setElements] = useState<PlantElement[]>([]);
  const [nextId, setNextId] = useState<number>(1);
  const [roomWidth] = useState<number>(4);
  const [roomHeight] = useState<number>(3);

  const addElement = (x: number, y: number) => {
    if (!selectedTool) return;
    
    const newElement: PlantElement = {
      id: nextId,
      type: selectedTool,
      x,
      y,
    };
    
    setElements([...elements, newElement]);
    setNextId(nextId + 1);
  };

  const removeElement = (id: number) => {
    setElements(elements.filter(el => el.id !== id));
  };

  const clearAll = () => {
    setElements([]);
  };

  const calculateWireLength = () => {
    const lamps = elements.filter(el => el.type === 'lamp').length;
    const outlets = elements.filter(el => el.type === 'outlet').length;
    const switches = elements.filter(el => el.type === 'switch').length;
    
    const perimeter = 2 * (roomWidth + roomHeight);
    const avgConnections = (lamps + outlets) * 1.5;
    
    return Math.ceil(perimeter + avgConnections);
  };

  const calculateCurrent = () => {
    const lamps = elements.filter(el => el.type === 'lamp').length;
    const outlets = elements.filter(el => el.type === 'outlet').length;
    
    const lampPower = lamps * 100;
    const outletPower = outlets * 1000;
    const totalPower = lampPower + outletPower;
    
    return (totalPower / 220).toFixed(2);
  };

  const getRecommendedBreaker = () => {
    const current = parseFloat(calculateCurrent());
    if (current <= 10) return '10A';
    if (current <= 15) return '15A';
    if (current <= 20) return '20A';
    if (current <= 25) return '25A';
    return '30A';
  };

  const getWireGauge = () => {
    const current = parseFloat(calculateCurrent());
    if (current <= 10) return '1.5mm²';
    if (current <= 15) return '2.5mm²';
    if (current <= 20) return '4.0mm²';
    return '6.0mm²';
  };

  const renderElement = (element: PlantElement, index: number) => {
    const svgX = 50 + (element.x / 100) * 200;
    const svgY = 50 + (element.y / 100) * 150;

    switch (element.type) {
      case 'lamp':
        return (
          <React.Fragment key={element.id}>
            <Circle 
              cx={svgX} 
              cy={svgY} 
              r="12" 
              fill="#FCD34D" 
              stroke="#1F2937" 
              strokeWidth="2" 
            />
            <Line x1={svgX - 8} y1={svgY - 8} x2={svgX + 8} y2={svgY + 8} stroke="#1F2937" strokeWidth="2" />
            <Line x1={svgX - 8} y1={svgY + 8} x2={svgX + 8} y2={svgY - 8} stroke="#1F2937" strokeWidth="2" />
            <SvgText x={svgX} y={svgY + 25} fill={Colors.light.text} fontSize="10" textAnchor="middle">L{index + 1}</SvgText>
          </React.Fragment>
        );
      case 'outlet':
        return (
          <React.Fragment key={element.id}>
            <Rect 
              x={svgX - 10} 
              y={svgY - 10} 
              width="20" 
              height="20" 
              fill="#10B981" 
              stroke="#1F2937" 
              strokeWidth="2" 
              rx="3"
            />
            <Circle cx={svgX - 4} cy={svgY - 2} r="2" fill="#1F2937" />
            <Circle cx={svgX + 4} cy={svgY - 2} r="2" fill="#1F2937" />
            <Circle cx={svgX} cy={svgY + 4} r="2" fill="#1F2937" />
            <SvgText x={svgX} y={svgY + 25} fill={Colors.light.text} fontSize="10" textAnchor="middle">T{index + 1}</SvgText>
          </React.Fragment>
        );
      case 'switch':
        return (
          <React.Fragment key={element.id}>
            <Rect 
              x={svgX - 10} 
              y={svgY - 10} 
              width="20" 
              height="20" 
              fill="#06B6D4" 
              stroke="#1F2937" 
              strokeWidth="2" 
              rx="3"
            />
            <SvgText x={svgX} y={svgY + 5} fill="#FFF" fontSize="12" textAnchor="middle" fontWeight="bold">I</SvgText>
            <SvgText x={svgX} y={svgY + 25} fill={Colors.light.text} fontSize="10" textAnchor="middle">S{index + 1}</SvgText>
          </React.Fragment>
        );
      default:
        return null;
    }
  };

  const lamps = elements.filter(el => el.type === 'lamp').length;
  const outlets = elements.filter(el => el.type === 'outlet').length;
  const switches = elements.filter(el => el.type === 'switch').length;

  return (
    <View style={styles.container}>
      <ScrollView 
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.infoBox}>
          <View style={styles.infoHeader}>
            <Info size={20} color="#06B6D4" />
            <Text style={styles.infoTitle}>Como usar</Text>
          </View>
          <Text style={styles.infoText}>
            1. Selecione uma ferramenta abaixo{'\n'}
            2. Toque na planta para adicionar elementos{'\n'}
            3. Toque em um elemento existente para removê-lo{'\n'}
            4. Veja os cálculos automáticos ao final
          </Text>
        </View>

        <View style={styles.toolsContainer}>
          <Text style={styles.toolsTitle}>Ferramentas:</Text>
          <View style={styles.toolsRow}>
            <TouchableOpacity
              style={[styles.toolButton, selectedTool === 'lamp' && styles.toolButtonActive]}
              onPress={() => setSelectedTool(selectedTool === 'lamp' ? null : 'lamp')}
              activeOpacity={0.7}
            >
              <Lightbulb size={20} color={selectedTool === 'lamp' ? '#FFF' : '#FCD34D'} />
              <Text style={[styles.toolButtonText, selectedTool === 'lamp' && styles.toolButtonTextActive]}>
                Lâmpada
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={[styles.toolButton, selectedTool === 'outlet' && styles.toolButtonActive]}
              onPress={() => setSelectedTool(selectedTool === 'outlet' ? null : 'outlet')}
              activeOpacity={0.7}
            >
              <Plug size={20} color={selectedTool === 'outlet' ? '#FFF' : '#10B981'} />
              <Text style={[styles.toolButtonText, selectedTool === 'outlet' && styles.toolButtonTextActive]}>
                Tomada
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={[styles.toolButton, selectedTool === 'switch' && styles.toolButtonActive]}
              onPress={() => setSelectedTool(selectedTool === 'switch' ? null : 'switch')}
              activeOpacity={0.7}
            >
              <ToggleLeft size={20} color={selectedTool === 'switch' ? '#FFF' : '#06B6D4'} />
              <Text style={[styles.toolButtonText, selectedTool === 'switch' && styles.toolButtonTextActive]}>
                Interruptor
              </Text>
            </TouchableOpacity>
          </View>
        </View>

        <View style={styles.plantContainer}>
          <View style={styles.plantHeader}>
            <Text style={styles.plantTitle}>Planta Elétrica ({roomWidth}m × {roomHeight}m)</Text>
            <TouchableOpacity onPress={clearAll} activeOpacity={0.7}>
              <Text style={styles.clearButton}>Limpar</Text>
            </TouchableOpacity>
          </View>

          <TouchableOpacity
            activeOpacity={1}
            onPress={(e) => {
              const layout = e.nativeEvent;
              if (layout && 'locationX' in layout && 'locationY' in layout) {
                const x = ((layout.locationX - 50) / 200) * 100;
                const y = ((layout.locationY - 50) / 150) * 100;
                
                if (x >= 0 && x <= 100 && y >= 0 && y <= 100) {
                  const clickedElement = elements.find(el => {
                    const dx = Math.abs(el.x - x);
                    const dy = Math.abs(el.y - y);
                    return dx < 10 && dy < 10;
                  });

                  if (clickedElement) {
                    removeElement(clickedElement.id);
                  } else if (selectedTool) {
                    addElement(x, y);
                  }
                }
              }
            }}
          >
            <Svg width="100%" height="250" viewBox="0 0 300 250">
              <Rect x="50" y="50" width="200" height="150" fill="#F8FAFC" stroke="#1F2937" strokeWidth="3" rx="4" />
              
              <Line x1="50" y1="100" x2="250" y2="100" stroke="#E2E8F0" strokeWidth="1" strokeDasharray="4,4" />
              <Line x1="50" y1="150" x2="250" y2="150" stroke="#E2E8F0" strokeWidth="1" strokeDasharray="4,4" />
              <Line x1="116" y1="50" x2="116" y2="200" stroke="#E2E8F0" strokeWidth="1" strokeDasharray="4,4" />
              <Line x1="183" y1="50" x2="183" y2="200" stroke="#E2E8F0" strokeWidth="1" strokeDasharray="4,4" />
              
              {elements.map((element, index) => renderElement(element, index))}
              
              <SvgText x="150" y="30" fill={Colors.light.textSecondary} fontSize="14" textAnchor="middle" fontWeight="bold">
                {roomWidth}m
              </SvgText>
              <SvgText x="25" y="125" fill={Colors.light.textSecondary} fontSize="14" textAnchor="middle" fontWeight="bold">
                {roomHeight}m
              </SvgText>
            </Svg>
          </TouchableOpacity>
        </View>

        <View style={styles.summaryContainer}>
          <View style={styles.summaryHeader}>
            <Zap size={20} color="#FFC107" fill="#FFC107" />
            <Text style={styles.summaryTitle}>Resumo da Instalação</Text>
          </View>

          <View style={styles.summaryGrid}>
            <View style={styles.summaryItem}>
              <Text style={styles.summaryLabel}>Lâmpadas:</Text>
              <Text style={styles.summaryValue}>{lamps}</Text>
            </View>
            <View style={styles.summaryItem}>
              <Text style={styles.summaryLabel}>Tomadas:</Text>
              <Text style={styles.summaryValue}>{outlets}</Text>
            </View>
            <View style={styles.summaryItem}>
              <Text style={styles.summaryLabel}>Interruptores:</Text>
              <Text style={styles.summaryValue}>{switches}</Text>
            </View>
          </View>
        </View>

        <View style={styles.calculationsContainer}>
          <Text style={styles.calculationsTitle}>Cálculos Automáticos</Text>
          
          <View style={styles.calculationRow}>
            <Text style={styles.calculationLabel}>Fio necessário (aprox.):</Text>
            <Text style={styles.calculationValue}>{calculateWireLength()}m</Text>
          </View>

          <View style={styles.calculationRow}>
            <Text style={styles.calculationLabel}>Corrente total estimada:</Text>
            <Text style={styles.calculationValue}>{calculateCurrent()}A</Text>
          </View>

          <View style={styles.calculationRow}>
            <Text style={styles.calculationLabel}>Disjuntor recomendado:</Text>
            <Text style={styles.calculationValue}>{getRecommendedBreaker()}</Text>
          </View>

          <View style={styles.calculationRow}>
            <Text style={styles.calculationLabel}>Bitola do fio:</Text>
            <Text style={styles.calculationValue}>{getWireGauge()}</Text>
          </View>

          <View style={styles.assumptionsBox}>
            <Text style={styles.assumptionsTitle}>Premissas do cálculo:</Text>
            <Text style={styles.assumptionsText}>
              • Cada lâmpada: 100W{'\n'}
              • Cada tomada: 1000W (estimativa){'\n'}
              • Tensão: 220V{'\n'}
              • Perímetro + conexões médias
            </Text>
          </View>
        </View>

        <View style={styles.legendContainer}>
          <Text style={styles.legendTitle}>Legenda:</Text>
          <View style={styles.legendItem}>
            <View style={[styles.legendIcon, { backgroundColor: '#FCD34D' }]}>
              <Lightbulb size={14} color="#1F2937" />
            </View>
            <Text style={styles.legendText}>Lâmpada (ponto de luz)</Text>
          </View>
          <View style={styles.legendItem}>
            <View style={[styles.legendIcon, { backgroundColor: '#10B981' }]}>
              <Plug size={14} color="#FFF" />
            </View>
            <Text style={styles.legendText}>Tomada (ponto de força)</Text>
          </View>
          <View style={styles.legendItem}>
            <View style={[styles.legendIcon, { backgroundColor: '#06B6D4' }]}>
              <ToggleLeft size={14} color="#FFF" />
            </View>
            <Text style={styles.legendText}>Interruptor</Text>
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
  toolsContainer: {
    backgroundColor: Colors.light.card,
    borderRadius: 16,
    padding: 16,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: Colors.light.border,
  },
  toolsTitle: {
    fontSize: 16,
    fontWeight: '600' as const,
    color: Colors.light.text,
    marginBottom: 12,
  },
  toolsRow: {
    flexDirection: 'row',
    gap: 12,
  },
  toolButton: {
    flex: 1,
    flexDirection: 'column',
    alignItems: 'center',
    padding: 12,
    borderRadius: 12,
    backgroundColor: Colors.light.background,
    borderWidth: 2,
    borderColor: Colors.light.border,
    gap: 6,
  },
  toolButtonActive: {
    backgroundColor: '#06B6D4',
    borderColor: '#06B6D4',
  },
  toolButtonText: {
    fontSize: 12,
    fontWeight: '600' as const,
    color: Colors.light.text,
  },
  toolButtonTextActive: {
    color: '#FFFFFF',
  },
  plantContainer: {
    backgroundColor: Colors.light.card,
    borderRadius: 16,
    padding: 16,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: Colors.light.border,
  },
  plantHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  plantTitle: {
    fontSize: 16,
    fontWeight: '600' as const,
    color: Colors.light.text,
  },
  clearButton: {
    fontSize: 14,
    fontWeight: '600' as const,
    color: '#EF4444',
  },
  summaryContainer: {
    backgroundColor: Colors.light.card,
    borderRadius: 16,
    padding: 16,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: Colors.light.border,
  },
  summaryHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 12,
  },
  summaryTitle: {
    fontSize: 16,
    fontWeight: '600' as const,
    color: Colors.light.text,
  },
  summaryGrid: {
    flexDirection: 'row',
    gap: 12,
  },
  summaryItem: {
    flex: 1,
    backgroundColor: Colors.light.background,
    borderRadius: 12,
    padding: 12,
    alignItems: 'center',
  },
  summaryLabel: {
    fontSize: 12,
    color: Colors.light.textSecondary,
    marginBottom: 4,
  },
  summaryValue: {
    fontSize: 24,
    fontWeight: '700' as const,
    color: '#06B6D4',
  },
  calculationsContainer: {
    backgroundColor: Colors.light.card,
    borderRadius: 16,
    padding: 16,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: Colors.light.border,
  },
  calculationsTitle: {
    fontSize: 16,
    fontWeight: '600' as const,
    color: Colors.light.text,
    marginBottom: 12,
  },
  calculationRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderBottomColor: Colors.light.border,
  },
  calculationLabel: {
    fontSize: 14,
    color: Colors.light.textSecondary,
  },
  calculationValue: {
    fontSize: 16,
    fontWeight: '700' as const,
    color: '#10B981',
  },
  assumptionsBox: {
    backgroundColor: Colors.light.background,
    borderRadius: 12,
    padding: 12,
    marginTop: 12,
  },
  assumptionsTitle: {
    fontSize: 13,
    fontWeight: '600' as const,
    color: Colors.light.text,
    marginBottom: 6,
  },
  assumptionsText: {
    fontSize: 12,
    color: Colors.light.textSecondary,
    lineHeight: 18,
  },
  legendContainer: {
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
    marginBottom: 10,
  },
  legendIcon: {
    width: 32,
    height: 32,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
    borderWidth: 1,
    borderColor: '#1F2937',
  },
  legendText: {
    fontSize: 14,
    color: Colors.light.textSecondary,
  },
});
